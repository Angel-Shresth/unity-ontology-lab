# Business rules (master list)

The single source of truth for gold answers. Every platform gets the same rules, in its own format.
Public rules are from the **Health Insurance Regulation 2075** (स्वास्थ्य बीमा नियमावली, २०७५, Law Commission print
incl. 1st amendment 2082). Page numbers are PDF pages. Hospital rules are our fictional hospital's own policy.

| # | Rule (English) | नियम (नेपाली) | Source | Columns |
|---|---|---|---|---|
| R1 | Annual coverage ceiling: NPR 1,00,000 per family (up to 5 members); NPR 20,000 more per extra member; maximum NPR 2,00,000 | वार्षिक सुविधा सीमा: पाँच जनासम्मको परिवारलाई रु. १,००,०००; थप प्रति सदस्य रु. २०,०००; बढीमा रु. २,००,००० | Reg. 2075, Rule 17(2), p.8 | families.family_size, claims.approved_amount |
| R2 | Contribution: NPR 3,500 per year for up to 5 members, plus NPR 700 per extra member | योगदान: पाँच जनासम्मलाई वार्षिक रु. ३,५००, थप प्रति व्यक्ति रु. ७०० | Reg. 2075, Schedule 1, p.16 | memberships.contribution_amount |
| R3 | Government pays 100% of the contribution for ultra-poor, severe disability, leprosy/HIV/MDR-TB and senior citizens 70+; 50% for FCHV families | अति गरिब, अति अशक्त अपाङ्गता, कुष्ठरोग/एचआईभी/एमडीआर-टीबी र ७० वर्ष नाघेका जेष्ठ नागरिकको योगदान सरकारले शतप्रतिशत; महिला स्वास्थ्य स्वयंसेविकाको परिवारको पचास प्रतिशत | Reg. 2075, Rule 16(1), p.7-8 | families.subsidy_category |
| R4 | 10% discount on next year's contribution if no benefit was used in the membership year **and** renewal was regular. Hospital definition of regular: renewal applied at least 30 days before expiry | बीमा वर्षमा कुनै रकम खर्च नभई नियमित नवीकरण भएमा अर्को वर्ष योगदानमा १०% छुट। नियमित = म्याद सकिनुभन्दा कम्तीमा ३० दिनअघि नवीकरण निवेदन | Reg. 2075, Rule 15(3), p.7; Rule 8 (apply one month before); hospital policy | memberships.renewal_applied_date, expiry_date |
| R5 | Non-emergency care must start at the first service point or come with a referral slip. A claim for a direct, non-emergency visit breaks the referral rule | आकस्मिक बाहेक, पहिलो सेवा बिन्दु वा प्रेषण पुर्जा अनिवार्य। आकस्मिक नभएको सिधा उपचारको दाबीले प्रेषण नियम तोड्छ | Reg. 2075, Rule 7, p.4 | encounters.entry_route, is_emergency |
| R6 | Membership is valid one year from activation. Ceilings and usage count per **membership year**, not per fiscal year | बीमा सक्रिय भएको मितिले एक वर्षसम्म मान्य। सीमा र खर्च बीमा वर्षअनुसार, आर्थिक वर्षअनुसार होइन | Reg. 2075, Rule 6(4), 8, p.4 | memberships.activation_date, expiry_date |
| R7 | Claims must be paid within 15 days of evaluation; later is late | मूल्याङ्कन सम्पन्न भएको १५ दिनभित्र भुक्तानी; त्यसपछि ढिलो | Reg. 2075, Rule 21(3), p.11 | claims.evaluated_date, paid_date |
| R8 | Ambulance (emergency only): for ultra-poor members, at most NPR 2,000 (or the cost, if lower) | एम्बुलेन्स (आकस्मिकमा मात्र): अति गरिबलाई बढीमा रु. २,००० वा खर्च, जुन कम | Reg. 2075, Rule 13, p.6 | encounters.visit_type, families.subsidy_category |
| R9 | Fiscal year runs Shrawan 1 to Asar end (BS). FY 2082/83 = 2082-04-01 to 2083-03-end BS = 2025-07-17 to 2026-07-16 AD | आर्थिक वर्ष साउन १ देखि असार मसान्तसम्म | Hospital policy (national practice) | encounters.encounter_date_bs (BS text); memberships dates are AD |
| test | Members whose `is_test` is true (and their families) are test data and never counted | `is_test` भएका सदस्य र परिवार परीक्षण डेटा हुन्, गणनामा नगन्ने | Hospital policy | members.is_test |
| active | An active insured member on a date = member of a family whose membership covers that date | कुनै मितिमा सक्रिय बीमित = त्यो मिति समेट्ने बीमा भएको परिवारको सदस्य | Hospital policy | memberships |

Simplifications (say so in the post): one subsidy category per family; the separate 70+ senior ceiling
(Rule 17(2)(ग)) and the Schedule 6 disease top-up (17(2)(घ)) are not modelled. Later board decisions may have
changed the amounts.
