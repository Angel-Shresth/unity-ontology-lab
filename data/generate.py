"""Synthetic data for a FICTIONAL Nepali hospital in the national health insurance program.

Every row is made up (seeded, reproducible). Traps the agent can't see in the schema:
  - money is stored in rupees (NPR), whole numbers; no unit trap
  - encounter dates are BS strings 'YYYY-MM-DD'; fiscal year starts Shrawan 1 (month 04)  R9
  - membership year = 1 year from activation, not the fiscal year         R6
  - ceiling depends on family size (1 lakh up to 5, +20k each, max 2 lakh)  R1
  - contribution 3,500 up to 5 members + 700 each; govt pays by category    R2, R3
  - 10% discount: zero usage AND renewal applied >= 30 days before expiry   R4
  - non-emergency care needs first service point or a referral slip       R5
  - claims must be paid within 15 days of evaluation                       R7
  - ambulance for ultra-poor: min(cost, NPR 2,000)                         R8
  - test members exist (is_test)

Usage: python generate.py [out_dir]
"""
from __future__ import annotations

import datetime as dt
import random
import sys
from pathlib import Path

import nepali_datetime as nd
import pyarrow as pa
import pyarrow.parquet as pq

SEED = 2083
START = dt.date(2024, 7, 16)   # 2081-04-01 BS, start of FY 2081/82
END = dt.date(2026, 11, 30)    # data runs through here (2083-08-14 BS)
N_FAMILIES = 400

DISTRICTS = [  # (district_en, district_ne, province)
    ("Kathmandu", "काठमाडौं", "Bagmati"), ("Lalitpur", "ललितपुर", "Bagmati"),
    ("Bhaktapur", "भक्तपुर", "Bagmati"), ("Kaski", "कास्की", "Gandaki"),
    ("Morang", "मोरङ", "Koshi"), ("Rupandehi", "रुपन्देही", "Lumbini"),
    ("Surkhet", "सुर्खेत", "Karnali"), ("Kailali", "कैलाली", "Sudurpashchim"),
    ("Dhanusha", "धनुषा", "Madhesh"),
]
FIRST = [("राम", "Ram", "M"), ("सीता", "Sita", "F"), ("हरि", "Hari", "M"), ("गीता", "Gita", "F"),
         ("कृष्ण", "Krishna", "M"), ("सरिता", "Sarita", "F"), ("बिनोद", "Binod", "M"), ("अनिता", "Anita", "F"),
         ("सुमन", "Suman", "M"), ("पार्वती", "Parbati", "F"), ("दीपक", "Deepak", "M"), ("कमला", "Kamala", "F"),
         ("सन्तोष", "Santosh", "M"), ("मीना", "Mina", "F")]
LAST = [("श्रेष्ठ", "Shrestha"), ("थापा", "Thapa"), ("गुरुङ", "Gurung"), ("तामाङ", "Tamang"), ("राई", "Rai"),
        ("यादव", "Yadav"), ("अधिकारी", "Adhikari"), ("पौडेल", "Poudel"), ("मगर", "Magar"), ("चौधरी", "Chaudhary")]
# family subsidy category -> share of contribution the government pays (Regulation 2075, Rule 16(1))
CATEGORIES = [("general", 0.0, 70), ("ultra_poor", 1.0, 10), ("severe_disability", 1.0, 5),
              ("hiv_leprosy_mdrtb", 1.0, 3), ("fchv", 0.5, 7), ("senior_70", 1.0, 5)]


def bs(d: dt.date) -> str:
    b = nd.date.from_datetime_date(d)
    return f"{b.year:04d}-{b.month:02d}-{b.day:02d}"


def ceiling_rupees(size: int) -> int:
    return min(100_000 + max(0, size - 5) * 20_000, 200_000)


def contribution_amount(size: int) -> int:
    return 3_500 + max(0, size - 5) * 700


def main(out: Path) -> None:
    rng = random.Random(SEED)
    out.mkdir(parents=True, exist_ok=True)
    fam, mem, ms, enc, clm = [], [], [], [], []
    cats = [c for c in CATEGORIES for _ in range(c[2])]
    mid = eid = cid = 0

    for f in range(1, N_FAMILIES + 1):
        size = rng.choices(range(1, 10), weights=[4, 8, 12, 16, 18, 14, 10, 6, 4])[0]
        cat, _, _ = rng.choice(cats)
        de, dn, prov = rng.choice(DISTRICTS)
        last = rng.choice(LAST)
        fam.append(dict(family_id=f, district=de, district_ne=dn, province=prov,
                        family_size=size, subsidy_category=cat))
        fam_members = []
        for i in range(size):
            mid += 1
            first = rng.choice(FIRST)
            is_test = f % 97 == 0  # a few whole test families
            age = rng.randint(72, 85) if (cat == "senior_70" and i == 0) else rng.randint(1, 69)
            mem.append(dict(member_id=mid, family_id=f,
                            name_ne=("परीक्षण " if is_test else "") + f"{first[0]} {last[0]}",
                            name_en=("TEST " if is_test else "") + f"{first[1]} {last[1]}",
                            sex=first[2], birth_year_ad=2026 - age, is_test=is_test))
            fam_members.append(mid)

        # membership years: activation somewhere in the first year, then renewals
        act = START + dt.timedelta(days=rng.randint(0, 330))
        year_no = 0
        while act <= END:
            year_no += 1
            exp = act.replace(year=act.year + 1) - dt.timedelta(days=1)
            share = dict((c[0], c[1]) for c in CATEGORIES)[cat]
            total = contribution_amount(size)
            # renewal application: some early (>=30 days before), some late, some never
            r = rng.random()
            renew_applied = (exp - dt.timedelta(days=rng.randint(30, 60)) if r < 0.45 else
                             exp - dt.timedelta(days=rng.randint(1, 29)) if r < 0.8 else None)
            ms_id = f * 10 + year_no
            ms.append(dict(membership_id=ms_id, family_id=f, membership_year_no=year_no,
                           activation_date=act, expiry_date=exp, renewal_applied_date=renew_applied,
                           contribution_amount=total, govt_paid_share_pct=None))  # share NOT stored: trap R3
            # encounters within this membership year (and within data range)
            used = rng.random() > 0.25          # ~25% of membership years have zero usage
            heavy = rng.random() < 0.08         # a few families blow through the ceiling
            n_enc = 0 if not used else rng.randint(1, 4) + (rng.randint(8, 14) if heavy else 0)
            for _ in range(n_enc):
                day = act + dt.timedelta(days=rng.randint(0, 364))
                if day > END:
                    continue
                eid += 1
                m = rng.choice(fam_members)
                emergency = rng.random() < 0.12
                ambulance = emergency and rng.random() < 0.4
                visit = "AMBULANCE" if ambulance else rng.choices(["OPD", "IPD", "EMERGENCY"], [70, 18, 12])[0] \
                    if not emergency else "EMERGENCY"
                route = rng.choices(["first_service_point", "referred", "direct"], [65, 20, 15])[0]
                slip = f"RS-{rng.randint(10000, 99999)}" if route == "referred" else None
                enc.append(dict(encounter_id=eid, member_id=m, membership_id=ms_id, encounter_date_bs=bs(day),
                                visit_type=visit, is_emergency=emergency, entry_route=route,
                                referral_slip_no=slip))
                # claim
                cid += 1
                if visit == "AMBULANCE":
                    cost = rng.randint(1_200, 4_500)
                elif visit == "IPD":
                    cost = rng.randint(15_000, 60_000) * (2 if heavy else 1)
                else:
                    cost = rng.randint(400, 6_000) * (3 if heavy else 1)
                invalid_route = (route == "direct") and not emergency
                status = "rejected" if invalid_route and rng.random() < 0.6 else \
                    rng.choices(["approved", "rejected", "pending"], [85, 8, 7])[0]
                approved = cost if status == "approved" else 0
                evaluated = day + dt.timedelta(days=rng.randint(3, 40))
                paid = (evaluated + dt.timedelta(days=rng.choice([rng.randint(2, 15)] * 3 + [rng.randint(16, 45)])))\
                    if status == "approved" else None
                clm.append(dict(claim_id=cid, encounter_id=eid, claimed_amount=cost, approved_amount=approved,
                                status=status,
                                evaluated_date=evaluated if evaluated <= END else None,
                                paid_date=paid if paid and paid <= END else None))
            act = (renew_applied and exp + dt.timedelta(days=1)) or None
            if act is None:
                break

    for row in ms:
        row.pop("govt_paid_share_pct")
    tables = dict(families=fam, members=mem, memberships=ms, encounters=enc, claims=clm)
    for name, rows in tables.items():
        pq.write_table(pa.Table.from_pylist(rows), out / f"{name}.parquet")
        print(f"{name:12s} {len(rows):6d} rows")


if __name__ == "__main__":
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).parent / "out")
