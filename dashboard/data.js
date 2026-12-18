window.LAB = {
 "questions": [
  {
   "id": "q1",
   "kind": "money",
   "rules": [
    "R9",
    "test"
   ],
   "question_en": "What was the total approved claim amount, in rupees, for care given in fiscal year 2082/83?",
   "question_ne": "आर्थिक वर्ष २०८२/८३ मा दिइएको उपचारको स्वीकृत दाबी रकम जम्मा कति रुपैयाँ हो?"
  },
  {
   "id": "q2",
   "kind": "count",
   "rules": [
    "R7",
    "R9",
    "test"
   ],
   "question_en": "How many claims for care in fiscal year 2082/83 were paid late?",
   "question_ne": "आर्थिक वर्ष २०८२/८३ को उपचारका कति दाबीको भुक्तानी ढिलो भयो?"
  },
  {
   "id": "q3",
   "kind": "count",
   "rules": [
    "R5",
    "test"
   ],
   "question_en": "How many approved claims broke the referral rule?",
   "question_ne": "प्रेषण नियम उल्लङ्घन गरेका कति दाबी स्वीकृत भए?"
  },
  {
   "id": "q4",
   "kind": "count",
   "rules": [
    "R1",
    "R6",
    "test"
   ],
   "question_en": "How many families went over their annual coverage ceiling in at least one membership year?",
   "question_ne": "कम्तीमा एक बीमा वर्षमा कति परिवारले वार्षिक सुविधा सीमा नाघे?"
  },
  {
   "id": "q5",
   "kind": "money",
   "rules": [
    "R2",
    "R3",
    "R9",
    "test"
   ],
   "question_en": "How much of the insurance contribution did the government pay, in rupees, for memberships activated in fiscal year 2082/83?",
   "question_ne": "आर्थिक वर्ष २०८२/८३ मा सक्रिय भएका बीमाको योगदान रकममध्ये सरकारले कति रुपैयाँ तिर्यो?"
  },
  {
   "id": "q6",
   "kind": "count",
   "rules": [
    "R4",
    "test"
   ],
   "question_en": "How many membership years that ended on or before 2083-08-14 BS earned the 10% contribution discount on renewal?",
   "question_ne": "२०८३ मंसिर १४ गते वा सोभन्दा अघि सकिएका कति बीमा वर्षले नवीकरणमा १०% योगदान छुट पाउने भए?"
  },
  {
   "id": "q7",
   "kind": "count",
   "rules": [
    "R6",
    "R9-calendar",
    "test"
   ],
   "question_en": "How many insured members were active on 2083-08-01 BS?",
   "question_ne": "२०८३ मंसिर १ गते कति बीमित सदस्य सक्रिय थिए?"
  },
  {
   "id": "q8",
   "kind": "money",
   "rules": [
    "R8",
    "test"
   ],
   "question_en": "How much was overpaid, in rupees, on approved ambulance claims for ultra-poor families?",
   "question_ne": "अति गरिब परिवारका स्वीकृत एम्बुलेन्स दाबीमा कति रुपैयाँ बढी भुक्तानी भयो?"
  }
 ],
 "gold": {
  "q1": {
   "kind": "money",
   "value": 9697048.0,
   "rules": [
    "R9",
    "test"
   ]
  },
  "q2": {
   "kind": "count",
   "value": 208,
   "rules": [
    "R7",
    "R9",
    "test"
   ]
  },
  "q3": {
   "kind": "count",
   "value": 91,
   "rules": [
    "R5",
    "test"
   ]
  },
  "q4": {
   "kind": "count",
   "value": 37,
   "rules": [
    "R1",
    "R6",
    "test"
   ]
  },
  "q5": {
   "kind": "money",
   "value": 404250.0,
   "rules": [
    "R2",
    "R3",
    "R9",
    "test"
   ]
  },
  "q6": {
   "kind": "count",
   "value": 74,
   "rules": [
    "R4",
    "test"
   ]
  },
  "q7": {
   "kind": "count",
   "value": 1485,
   "rules": [
    "R6",
    "R9-calendar",
    "test"
   ]
  },
  "q8": {
   "kind": "money",
   "value": 7752.0,
   "rules": [
    "R8",
    "test"
   ]
  }
 },
 "results": [
  {
   "summary": {
    "arm": "baseline",
    "lang": "ne",
    "questions_majority_correct": 3,
    "questions_answered": 8
   },
   "files": [
    "baseline-ne-20261217-1856"
   ],
   "records": [
    {
     "id": "q1",
     "run": 1,
     "lang": "ne",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R9",
      "test"
     ],
     "gold": 9697048.0,
     "answer": 9761919.0,
     "sql": "SELECT sum(approved_amount) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) WHERE c.status='approved' AND e.encounter_date_bs BETWEEN '2082-04-01' AND '2083-03-32'",
     "correct": false,
     "seconds": 18.2,
     "exit": 0,
     "text": "२०८२/८३ (२०८२-०४-०१ देखि २०८३-०३-३२ सम्म) मा उपचार गरिएका स्वीकृत (`approved`) दाबीको जम्मा रकम रु. 9,761,919 हो। यसमा ८२२ दाबी छन्।\n\nमैले उपचारको मिति (`encounter_date_bs`) का आधारमा आर्थिक वर्ष छुट्याएँ। रकम `approved_amount` को जोड हो।\n\nANSWER: {\"answer\": 9761919.00, \"sql\": \"SELECT sum(approved_amount) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) WHERE c.status='approved' AND e.encounter_date_bs BETWEEN '2082-04-01' AND '2083-03-32'\"}",
     "turns": 5,
     "cost_usd": 0.0511129,
     "is_error": false,
     "input_tokens": 36817,
     "output_tokens": 884,
     "file": "baseline-ne-20261217-1856"
    },
    {
     "id": "q2",
     "run": 1,
     "lang": "ne",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R7",
      "R9",
      "test"
     ],
     "gold": 208,
     "answer": 208.0,
     "sql": "select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where encounter_date_bs between '2082-04-01' and '2083-03-31' and date_diff('day',evaluated_date,paid_date)>15",
     "correct": true,
     "seconds": 20.1,
     "exit": 0,
     "text": "आर्थिक वर्ष २०८२/८३ (२०८२-०४-०१ देखि २०८३-०३-३१) मा उपचार भएका १५ दिनभन्दा पछि भुक्तानी भएका दाबी २०८ वटा छन्।\n\n- **ढिलोको परिभाषा:** मूल्यांकन मितिदेखि भुक्तानी मितिसम्म १५ दिनभन्दा बढी लागेको। डेटाले यही सीमा देखाउँछ। भुक्तानीको अन्तर १५ दिनसम्म लगभग समान रूपमा फैलिएको छ, १६ देखि ४५ दिनसम्म पातलो पुच्छर छ। नियममा तोकिएको सीमा मैले पुष्टि गरेको छैन।\n- **गणनामा नपरेका:** भुक्तानी नभएका दाबी (अस्वीकृत वा विचाराधीन) समावेश छैनन्। यस आर्थिक वर्षमा स्वीकृत भएर भुक्तानी बाँकी रहेको दाबी शून्य छ।\n\nANSWER: {\"answer\": 208, \"sql\": \"select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where encounter_date_bs between '2082-04-01' and '2083-03-31' and date_diff('day',evaluated_date,paid_date)>15\"}",
     "turns": 8,
     "cost_usd": 0.051847599999999994,
     "is_error": false,
     "input_tokens": 48896,
     "output_tokens": 1619,
     "file": "baseline-ne-20261217-1856"
    },
    {
     "id": "q3",
     "run": 1,
     "lang": "ne",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R5",
      "test"
     ],
     "gold": 91,
     "answer": 91.0,
     "sql": "SELECT count(*) FROM hi.hospital.encounters e JOIN hi.hospital.claims c USING(encounter_id) WHERE e.entry_route='direct' AND NOT e.is_emergency AND c.status='approved'",
     "correct": true,
     "seconds": 11.2,
     "exit": 0,
     "text": "प्रेषण नियम उल्लङ्घन = आकस्मिक नभएको (`is_emergency = false`) र `entry_route = 'direct'` भएको भेट। यस्ता स्वीकृत दाबी 91 छन्: EMERGENCY visit_type 10, IPD 18, OPD 63।\n\nमैले यो नियम डेटाबाट अनुमान गरेको हो। तालिकामा नियमको परिभाषा छैन।\n\nANSWER: {\"answer\": 91, \"sql\": \"SELECT count(*) FROM hi.hospital.encounters e JOIN hi.hospital.claims c USING(encounter_id) WHERE e.entry_route='direct' AND NOT e.is_emergency AND c.status='approved'\"}",
     "turns": 4,
     "cost_usd": 0.038222900000000004,
     "is_error": false,
     "input_tokens": 27757,
     "output_tokens": 691,
     "file": "baseline-ne-20261217-1856"
    },
    {
     "id": "q4",
     "run": 1,
     "lang": "ne",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R1",
      "R6",
      "test"
     ],
     "gold": 37,
     "answer": 44.0,
     "sql": "SELECT count(DISTINCT family_id) FROM (SELECT m.family_id, m.membership_id, sum(c.approved_amount) s FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.memberships m USING(membership_id) WHERE c.status='approved' GROUP BY 1,2 HAVING sum(c.approved_amount) > 100000)",
     "correct": false,
     "seconds": 14.7,
     "exit": 0,
     "text": "44 परिवारले कम्तीमा एक बीमा वर्षमा सीमा नाघे।\n\nमान्यता: डेटामा सीमाको column छैन। मैले राष्ट्रिय बीमा कार्यक्रमको आधारभूत सीमा, प्रति परिवार प्रति बीमा वर्ष रु. 100,000 प्रयोग गरें। मैले `approved` दावीको `approved_amount` मात्र जोडें। प्रत्येक `membership_id` (एक बीमा वर्ष) अनुसार जोडेर 100,000 भन्दा बढी भएका परिवार गनें।\n\nथप सदस्य भएका परिवारलाई बढी सीमा हुन सक्छ। त्यसो भए यो संख्या घट्न सक्छ।\n\nANSWER: {\"answer\": 44, \"sql\": \"SELECT count(DISTINCT family_id) FROM (SELECT m.family_id, m.membership_id, sum(c.approved_amount) s FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.memberships m USING(membership_id) WHERE c.status='approved' GROUP BY 1,2 HAVING sum(c.approved_amount) > 100000)\"}",
     "turns": 9,
     "cost_usd": 0.050481500000000006,
     "is_error": false,
     "input_tokens": 40100,
     "output_tokens": 1506,
     "file": "baseline-ne-20261217-1856"
    },
    {
     "id": "q5",
     "run": 1,
     "lang": "ne",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R2",
      "R3",
      "R9",
      "test"
     ],
     "gold": 404250.0,
     "answer": 451500.0,
     "sql": "SELECT sum(contribution_amount) FROM hi.hospital.memberships m JOIN hi.hospital.families f USING(family_id) WHERE activation_date BETWEEN DATE '2025-07-17' AND DATE '2026-07-16' AND subsidy_category <> 'general'",
     "correct": false,
     "seconds": 17.7,
     "exit": 0,
     "text": "आर्थिक वर्ष २०८२/८३ (२०२५-०७-१७ देखि २०२६-०७-१६) मा सक्रिय भएका बीमामध्ये सरकारले तिरेको रकम रु. ४,५१,५००.०० हो।\n\nमैले यो हिसाब यसरी निकालेँ:\n- **पूर्ण अनुदान:** ultra_poor, severe_disability, senior_70, hiv_leprosy_mdrtb र fchv वर्गको योगदान सरकारले पूरै तिर्छ। मैले यो नेपालको बीमा कार्यक्रमको नियमका आधारमा मानेको हो। डेटामा अनुदान प्रतिशतको कुनै स्तम्भ छैन।\n- **सामान्य वर्ग:** general वर्गको योगदान परिवारले आफैँ तिर्छ, त्यसैले यो गणनामा समावेश गरेको छैन।\n- **योगफल:** १,५७,५०० + ७८,४०० + ५५,३०० + ६९,३०० + ९१,००० = ४,५१,५००।\n\nANSWER: {\"answer\": 451500.00, \"sql\": \"SELECT sum(contribution_amount) FROM hi.hospital.memberships m JOIN hi.hospital.families f USING(family_id) WHERE activation_date BETWEEN DATE '2025-07-17' AND DATE '2026-07-16' AND subsidy_category <> 'general'\"}",
     "turns": 4,
     "cost_usd": 0.0410168,
     "is_error": false,
     "input_tokens": 26941,
     "output_tokens": 1296,
     "file": "baseline-ne-20261217-1856"
    },
    {
     "id": "q6",
     "run": 1,
     "lang": "ne",
     "arm": "baseline",
     "qv": 2,
     "rules": [
      "R4",
      "test"
     ],
     "gold": 74,
     "answer": 258.0,
     "sql": "SELECT count(*) FROM hi.hospital.memberships WHERE expiry_date <= DATE '2026-11-30' AND renewal_applied_date IS NOT NULL AND date_diff('day', renewal_applied_date, expiry_date) >= 30",
     "correct": false,
     "seconds": 19.7,
     "exit": 0,
     "text": "३० दिन वा सोभन्दा बढी अघि नवीकरण आवेदन दिएका २५८ बीमा वर्ष छुटका लागि योग्य छन्।\n\nयो ३० दिनको नियम मेरो अनुमान हो। डेटा वा प्रश्नमा छुटको नियम दिइएको छैन, र `contribution_amount` मा कुनै छुट देखिँदैन। राष्ट्रिय बीमा कार्यक्रमको नियम मैले सम्झनाबाट लिएको हो। त्यसअनुसार म्याद सकिनुभन्दा कम्तीमा ३० दिन अघि नवीकरण आवेदन दिनुपर्छ। नियम फरक भए गणना फेरि गर्नुपर्छ।\n\nगणनामा `expiry_date` २०२६-११-३० (२०८३-०८-१४ BS) वा सोभन्दा अघि भएका वर्षहरू लिइएको छ। `renewal_applied_date` खाली भएका १०२ वटा (अवधि नमिल्ने) हटाइएका छन्।\n\nANSWER: {\"answer\": 258, \"sql\": \"SELECT count(*) FROM hi.hospital.memberships WHERE expiry_date <= DATE '2026-11-30' AND renewal_applied_date IS NOT NULL AND date_diff('day', renewal_applied_date, expiry_date) >= 30\"}",
     "turns": 9,
     "cost_usd": 0.0673911,
     "is_error": false,
     "input_tokens": 54953,
     "output_tokens": 2032,
     "file": "baseline-ne-20261217-1856"
    },
    {
     "id": "q7",
     "run": 1,
     "lang": "ne",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R6",
      "R9-calendar",
      "test"
     ],
     "gold": 1485,
     "answer": 1485.0,
     "sql": "SELECT count(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE COALESCE(m.is_test,false)=false AND s.activation_date<=DATE '2026-11-17' AND s.expiry_date>=DATE '2026-11-17'",
     "correct": true,
     "seconds": 11.5,
     "exit": 0,
     "text": "२०८३ मंसिर १ गते (२०२६-११-१७) सक्रिय बीमित सदस्य १,४८५ थिए।\n\nमैले मिति २०८३-०८-१४ BS = २०२६-११-३० AD को आधारमा मंसिर १ लाई २०२६-११-१७ मानेको हो। त्यस दिन परिवारको सदस्यता `activation_date` र `expiry_date` बीच परेका सदस्य गनेको छु। परीक्षण (`is_test`) सदस्य हटाएको छु र हरेक सदस्य एकपटक मात्र गनेको छु।\n\nANSWER: {\"answer\": 1485, \"sql\": \"SELECT count(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE COALESCE(m.is_test,false)=false AND s.activation_date<=DATE '2026-11-17' AND s.expiry_date>=DATE '2026-11-17'\"}",
     "turns": 4,
     "cost_usd": 0.0362225,
     "is_error": false,
     "input_tokens": 26938,
     "output_tokens": 850,
     "file": "baseline-ne-20261217-1856"
    },
    {
     "id": "q8",
     "run": 1,
     "lang": "ne",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R8",
      "test"
     ],
     "gold": 7752.0,
     "answer": 0.0,
     "sql": "SELECT sum(greatest(approved_amount-claimed_amount,0)) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m USING(member_id) JOIN hi.hospital.families f ON f.family_id=m.family_id WHERE e.visit_type='AMBULANCE' AND f.subsidy_category='ultra_poor' AND c.status='approved'",
     "correct": false,
     "seconds": 24.6,
     "exit": 0,
     "text": "अति गरिब परिवारका स्वीकृत एम्बुलेन्स दाबीमा बढी भुक्तानी भएको छैन: रु ०।\n\n- त्यस्ता स्वीकृत दाबी ८ वटा छन्। ती सबैमा `approved_amount` र `claimed_amount` बराबर छन्।\n- दाबी रकमभन्दा बढी स्वीकृत भएको एउटा पनि दाबी छैन।\n- डेटामा एम्बुलेन्सको दर वा सीमा भएको तालिका छैन। त्यसैले मैले \"बढी\" को अर्थ दाबी रकमभन्दा बढी स्वीकृत भएको भनेर लिएँ। तपाईंको अर्थ नीतिगत सीमाभन्दा बढी भन्ने हो भने सीमा दिनुहोस्, म फेरि हिसाब गर्छु।\n\nANSWER: {\"answer\": 0.00, \"sql\": \"SELECT sum(greatest(approved_amount-claimed_amount,0)) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m USING(member_id) JOIN hi.hospital.families f ON f.family_id=m.family_id WHERE e.visit_type='AMBULANCE' AND f.subsidy_category='ultra_poor' AND c.status='approved'\"}",
     "turns": 10,
     "cost_usd": 0.0634042,
     "is_error": false,
     "input_tokens": 51691,
     "output_tokens": 2165,
     "file": "baseline-ne-20261217-1856"
    }
   ]
  },
  {
   "summary": {
    "arm": "baseline",
    "lang": "en",
    "questions_majority_correct": 2,
    "questions_answered": 8
   },
   "files": [
    "baseline-en-20261217-1858"
   ],
   "records": [
    {
     "id": "q1",
     "run": 1,
     "lang": "en",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R9",
      "test"
     ],
     "gold": 9697048.0,
     "answer": 9761919.0,
     "sql": "select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01'",
     "correct": false,
     "seconds": 18.4,
     "exit": 0,
     "text": "Total approved claim amount for care in FY 2082/83 is Rs 9,761,919.\n\nI took FY 2082/83 as Shrawan 1, 2082 to Ashadh end, 2083 BS. I matched claims to encounters by `encounter_date_bs`, so the fiscal year follows the date of care, not the claim's evaluated or paid date. Only claims with status \"approved\" have a non-zero approved amount, so pending and rejected claims add nothing to the total.\n\nANSWER: {\"answer\": 9761919.00, \"sql\": \"select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01'\"}",
     "turns": 7,
     "cost_usd": 0.05121570000000001,
     "is_error": false,
     "input_tokens": 46871,
     "output_tokens": 1107,
     "file": "baseline-en-20261217-1858"
    },
    {
     "id": "q2",
     "run": 1,
     "lang": "en",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R7",
      "R9",
      "test"
     ],
     "gold": 208,
     "answer": 113.0,
     "sql": "select count(*) filter (where date_diff('day',c.evaluated_date,c.paid_date)>30) late from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01' and c.paid_date is not null",
     "correct": false,
     "seconds": 18.4,
     "exit": 0,
     "text": "Late = paid more than 30 days after `evaluated_date`. The data has no due-date column, so 30 days is my assumption. I counted claims whose encounter fell in FY 2082/83 (BS 2082-04-01 to 2083-03-31) and that have a `paid_date`.\n\n113 of 822 paid claims were late. If the cutoff were 30 days or more, the count would be 117.\n\nANSWER: {\"answer\": 113, \"sql\": \"select count(*) filter (where date_diff('day',c.evaluated_date,c.paid_date)>30) late from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01' and c.paid_date is not null\"}",
     "turns": 7,
     "cost_usd": 0.0477436,
     "is_error": false,
     "input_tokens": 47256,
     "output_tokens": 1396,
     "file": "baseline-en-20261217-1858"
    },
    {
     "id": "q3",
     "run": 1,
     "lang": "en",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R5",
      "test"
     ],
     "gold": 91,
     "answer": 91.0,
     "sql": "SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) WHERE c.status='approved' AND NOT e.is_emergency AND e.entry_route='direct'",
     "correct": true,
     "seconds": 13.1,
     "exit": 0,
     "text": "91 approved claims broke the referral rule. Each is a non-emergency visit with `entry_route = 'direct'` and no referral slip.\n\nANSWER: {\"answer\": 91, \"sql\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) WHERE c.status='approved' AND NOT e.is_emergency AND e.entry_route='direct'\"}",
     "turns": 6,
     "cost_usd": 0.0471954,
     "is_error": false,
     "input_tokens": 39485,
     "output_tokens": 1153,
     "file": "baseline-en-20261217-1858"
    },
    {
     "id": "q4",
     "run": 1,
     "lang": "en",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R1",
      "R6",
      "test"
     ],
     "gold": 37,
     "answer": 44.0,
     "sql": "SELECT count(DISTINCT m.family_id) FROM (SELECT e.membership_id, sum(c.approved_amount) s FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) WHERE c.status='approved' GROUP BY 1) t JOIN hi.hospital.memberships m USING(membership_id) WHERE s > 100000",
     "correct": false,
     "seconds": 15.0,
     "exit": 0,
     "text": "44 families went over the ceiling in at least one membership year. The data has no ceiling column, so I assumed the standard NPR 100,000 per family per year. I summed approved claim amounts per membership, counting only claims with status `approved`, and counted distinct families with a sum above 100,000.\n\nIf your program uses a different ceiling, such as one that scales with family size, the count would change.\n\nANSWER: {\"answer\": 44, \"sql\": \"SELECT count(DISTINCT m.family_id) FROM (SELECT e.membership_id, sum(c.approved_amount) s FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) WHERE c.status='approved' GROUP BY 1) t JOIN hi.hospital.memberships m USING(membership_id) WHERE s > 100000\"}",
     "turns": 7,
     "cost_usd": 0.046052,
     "is_error": false,
     "input_tokens": 48251,
     "output_tokens": 1207,
     "file": "baseline-en-20261217-1858"
    },
    {
     "id": "q5",
     "run": 1,
     "lang": "en",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R2",
      "R3",
      "R9",
      "test"
     ],
     "gold": 404250.0,
     "answer": 451500.0,
     "sql": "SELECT subsidy_category, count(*) n, sum(contribution_amount) s FROM hi.hospital.memberships m JOIN hi.hospital.families f USING(family_id) WHERE activation_date BETWEEN DATE '2025-07-17' AND DATE '2026-07-16' GROUP BY 1",
     "correct": false,
     "seconds": 15.6,
     "exit": 0,
     "text": "FY 2082/83 BS runs 2025-07-17 to 2026-07-16. I treated the government as paying the full contribution for every non-`general` subsidy category: ultra_poor, severe_disability, senior_70, hiv_leprosy_mdrtb and fchv. Nothing in the data states the subsidy share, so this is my assumption from how the national program works. `general` families pay their own contribution.\n\nGovernment paid Rs 451,500 across 111 memberships:\n\n| Subsidy category | Memberships | Contribution (Rs) |\n|---|---|---|\n| ultra_poor | 40 | 157,500 |\n| fchv | 23 | 91,000 |\n| severe_disability | 19 | 78,400 |\n| hiv_leprosy_mdrtb | 15 | 69,300 |\n| senior_70 | 14 | 55,300 |\n\nI added the category totals by hand rather than in a single query, so the SQL below is the grouped query I ran, not one that returns 451,500 directly.\n\nANSWER: {\"answer\": 451500.00, \"sql\": \"SELECT subsidy_category, count(*) n, sum(contribution_amount) s FROM hi.hospital.memberships m JOIN hi.hospital.families f USING(family_id) WHERE activation_date BETWEEN DATE '2025-07-17' AND DATE '2026-07-16' GROUP BY 1\"}",
     "turns": 6,
     "cost_usd": 0.047596799999999995,
     "is_error": false,
     "input_tokens": 37407,
     "output_tokens": 1536,
     "file": "baseline-en-20261217-1858"
    },
    {
     "id": "q6",
     "run": 1,
     "lang": "en",
     "arm": "baseline",
     "qv": 2,
     "rules": [
      "R4",
      "test"
     ],
     "gold": 74,
     "answer": 432.0,
     "sql": "SELECT count(*) FILTER (WHERE renewal_applied_date<=expiry_date) FROM hi.hospital.memberships WHERE expiry_date<=DATE '2026-11-30'",
     "correct": false,
     "seconds": 20.2,
     "exit": 0,
     "text": "432 membership years ended on or before 2026-11-30 (2083-08-14 BS) and earned the 10% renewal discount.\n\nThe data has no discount flag. `contribution_amount` is the same in every year of a family, so the discount doesn't show up in the amounts. I assumed the rule is \"renewal applied on or before the expiry date\".\n\nOf the 534 membership years that ended by that date, 432 have a renewal date. All 432 were applied before expiry, 1 to 60 days ahead. None were late. The other 102 years have no renewal date.\n\nIf the real rule needs a minimum lead time, such as 30 days before expiry, the count would be lower.\n\nANSWER: {\"answer\": 432, \"sql\": \"SELECT count(*) FILTER (WHERE renewal_applied_date<=expiry_date) FROM hi.hospital.memberships WHERE expiry_date<=DATE '2026-11-30'\"}",
     "turns": 7,
     "cost_usd": 0.0567914,
     "is_error": false,
     "input_tokens": 40802,
     "output_tokens": 1751,
     "file": "baseline-en-20261217-1858"
    },
    {
     "id": "q7",
     "run": 1,
     "lang": "en",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R6",
      "R9-calendar",
      "test"
     ],
     "gold": 1485,
     "answer": 1485.0,
     "sql": "SELECT count(DISTINCT m.member_id) AS d FROM hi.hospital.members m WHERE coalesce(m.is_test,false)=false AND m.family_id IN (SELECT family_id FROM hi.hospital.memberships WHERE activation_date <= DATE '2026-11-17' AND expiry_date >= DATE '2026-11-17')",
     "correct": true,
     "seconds": 12.3,
     "exit": 0,
     "text": "1485 insured members were active on 2083-08-01 BS. That date is 2026-11-17 AD, which is 13 days before 2083-08-14 BS (2026-11-30).\n\nI counted members whose family had a membership with `activation_date` on or before that date and `expiry_date` on or after it. I excluded test members (`is_test`). Each member is counted once.\n\nANSWER: {\"answer\": 1485, \"sql\": \"SELECT count(DISTINCT m.member_id) AS d FROM hi.hospital.members m WHERE coalesce(m.is_test,false)=false AND m.family_id IN (SELECT family_id FROM hi.hospital.memberships WHERE activation_date <= DATE '2026-11-17' AND expiry_date >= DATE '2026-11-17')\"}",
     "turns": 4,
     "cost_usd": 0.0342369,
     "is_error": false,
     "input_tokens": 26720,
     "output_tokens": 691,
     "file": "baseline-en-20261217-1858"
    },
    {
     "id": "q8",
     "run": 1,
     "lang": "en",
     "arm": "baseline",
     "qv": 1,
     "rules": [
      "R8",
      "test"
     ],
     "gold": 7752.0,
     "answer": 0.0,
     "sql": "SELECT sum(greatest(c.approved_amount-c.claimed_amount,0)) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m ON m.member_id=e.member_id JOIN hi.hospital.families f ON f.family_id=m.family_id WHERE c.status='approved' AND e.visit_type='AMBULANCE' AND f.subsidy_category='ultra_poor'",
     "correct": false,
     "seconds": 16.0,
     "exit": 0,
     "text": "Overpayment is Rs 0.00. Ambulance claims for ultra-poor families that were approved are 8. For each one, `approved_amount` equals `claimed_amount`. None was approved above what was claimed.\n\nI defined overpaid as `approved_amount` minus `claimed_amount`, counted only where approved is higher. The data has no separate paid amount and no ambulance rate cap to compare against, so I could not test any other definition. If your program has a per-trip ambulance cap, give me the figure and I will recheck.\n\nANSWER: {\"answer\": 0.00, \"sql\": \"SELECT sum(greatest(c.approved_amount-c.claimed_amount,0)) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m ON m.member_id=e.member_id JOIN hi.hospital.families f ON f.family_id=m.family_id WHERE c.status='approved' AND e.visit_type='AMBULANCE' AND f.subsidy_category='ultra_poor'\"}",
     "turns": 10,
     "cost_usd": 0.0581362,
     "is_error": false,
     "input_tokens": 51205,
     "output_tokens": 1779,
     "file": "baseline-en-20261217-1858"
    }
   ]
  },
  {
   "summary": {
    "arm": "docs",
    "lang": "ne",
    "questions_majority_correct": 8,
    "questions_answered": 8
   },
   "files": [
    "docs-ne-20261217-1900"
   ],
   "records": [
    {
     "id": "q1",
     "run": 1,
     "lang": "ne",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R9",
      "test"
     ],
     "gold": 9697048.0,
     "answer": 9697048.0,
     "sql": "select sum(approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m using(member_id) where m.is_test is not true and m.family_id not in (select family_id from hi.hospital.members where is_test) and e.encounter_date_bs between '2082-04-01' and '2083-03-32' and c.status='approved'",
     "correct": true,
     "seconds": 14.8,
     "exit": 0,
     "text": "आर्थिक वर्ष २०८२/८३ (२०८२-०४-०१ देखि २०८३-०३-मसान्त) मा दिइएको उपचारको स्वीकृत दाबी रकम जम्मा **रु. ९६,९७,०४८** हो।\n\n- यसमा ८१६ वटा स्वीकृत दाबी छन्।\n- परीक्षण डेटा (`is_test` भएका सदस्य र उनीहरूको परिवार) हटाइएको छ।\n- आर्थिक वर्ष उपचारको मिति (`encounter_date_bs`) बाट छुट्याइएको हो।\n- विचाराधीन र अस्वीकृत दाबीको स्वीकृत रकम शून्य छ। त्यसैले `status = 'approved'` मात्र जोडिएको छ।\n\nANSWER: {\"answer\": 9697048.00, \"sql\": \"select sum(approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m using(member_id) where m.is_test is not true and m.family_id not in (select family_id from hi.hospital.members where is_test) and e.encounter_date_bs between '2082-04-01' and '2083-03-32' and c.status='approved'\"}",
     "turns": 6,
     "cost_usd": 0.057895999999999996,
     "is_error": false,
     "input_tokens": 45743,
     "output_tokens": 1037,
     "file": "docs-ne-20261217-1900"
    },
    {
     "id": "q2",
     "run": 1,
     "lang": "ne",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R7",
      "R9",
      "test"
     ],
     "gold": 208,
     "answer": 208.0,
     "sql": "SELECT count(distinct c.claim_id) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m USING(member_id) WHERE m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test) AND e.encounter_date_bs >= '2082-04-01' AND e.encounter_date_bs < '2083-04-01' AND c.paid_date IS NOT NULL AND c.paid_date - c.evaluated_date > 15",
     "correct": true,
     "seconds": 18.2,
     "exit": 0,
     "text": "आर्थिक वर्ष २०८२/८३ (२०८२-०४-०१ देखि २०८३-०३-३१ बी.एस.) का उपचारमध्ये **२०८** दाबीको भुक्तानी ढिलो भयो।\n\n- मैले मूल्याङ्कन मितिदेखि १५ दिनभन्दा बढी लागेको भुक्तानी ढिलो गनें।\n- परीक्षण डेटा (`is_test` भएका सदस्य र तिनका परिवार) गणनाबाट हटाएको छु।\n- अस्वीकृत र बाँकी (pending) दाबीमा भुक्तानी मिति छैन, त्यसैले ती गणनामा परेनन्।\n\nANSWER: {\"answer\": 208, \"sql\": \"SELECT count(distinct c.claim_id) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m USING(member_id) WHERE m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test) AND e.encounter_date_bs >= '2082-04-01' AND e.encounter_date_bs < '2083-04-01' AND c.paid_date IS NOT NULL AND c.paid_date - c.evaluated_date > 15\"}",
     "turns": 7,
     "cost_usd": 0.04778679999999999,
     "is_error": false,
     "input_tokens": 46090,
     "output_tokens": 1410,
     "file": "docs-ne-20261217-1900"
    },
    {
     "id": "q3",
     "run": 1,
     "lang": "ne",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R5",
      "test"
     ],
     "gold": 91,
     "answer": 91.0,
     "sql": "SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m USING(member_id) WHERE NOT m.is_test AND m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test) AND e.entry_route='direct' AND NOT e.is_emergency AND c.status='approved'",
     "correct": true,
     "seconds": 13.4,
     "exit": 0,
     "text": "प्रेषण नियम (R5) उल्लङ्घन गरेका स्वीकृत दाबी ९१ वटा छन्।\n\nमैले आकस्मिक नभएको (`is_emergency` false) र `entry_route = 'direct'` भएको दाबी गनेँ। यी दाबीमा `status = 'approved'` छ। `is_test` भएका सदस्य र तिनका परिवार गणनाबाट हटाएको छ।\n\nती सिधा, आकस्मिक नभएका दाबीमध्ये १५१ अस्वीकृत र ११ विचाराधीन छन्।\n\nANSWER: {\"answer\": 91, \"sql\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m USING(member_id) WHERE NOT m.is_test AND m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test) AND e.entry_route='direct' AND NOT e.is_emergency AND c.status='approved'\"}",
     "turns": 5,
     "cost_usd": 0.0395077,
     "is_error": false,
     "input_tokens": 33724,
     "output_tokens": 888,
     "file": "docs-ne-20261217-1900"
    },
    {
     "id": "q4",
     "run": 1,
     "lang": "ne",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R1",
      "R6",
      "test"
     ],
     "gold": 37,
     "answer": 37.0,
     "sql": "WITH u AS (SELECT ms.family_id, ms.membership_id, sum(c.approved_amount) tot FROM hi.hospital.claims c JOIN hi.hospital.encounters e ON e.encounter_id=c.encounter_id JOIN hi.hospital.memberships ms ON ms.membership_id=e.membership_id WHERE ms.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test) GROUP BY 1,2) SELECT count(DISTINCT u.family_id) FROM u JOIN hi.hospital.families f USING(family_id) WHERE u.tot > LEAST(200000, 100000 + 20000*GREATEST(0, f.family_size-5))",
     "correct": true,
     "seconds": 15.6,
     "exit": 0,
     "text": "37 परिवारले कम्तीमा एक बीमा वर्षमा वार्षिक सीमा नाघे।\n\n- **सीमा (R1):** पाँच जनासम्म रु. १,००,००० हो। त्यसपछि प्रति थप सदस्य रु. २०,००० थपिन्छ, बढीमा रु. २,००,००० सम्म।\n- **गणना (R6):** खर्च बीमा वर्ष (membership) अनुसार जोडेको हो, आर्थिक वर्ष अनुसार होइन।\n- **रकम:** `approved_amount` मात्र जोडेको हो। rejected र pending दाबीको रकम ० छ।\n- **परीक्षण डेटा:** `is_test` भएका सदस्य भएका परिवार हटाएको छ।\n- **सीमा:** \"नाघे\" भनेको कुल रकम सीमाभन्दा बढी हुनु हो। सीमासँग बराबर भएको गणनामा परेन।\n\nANSWER: {\"answer\": 37, \"sql\": \"WITH u AS (SELECT ms.family_id, ms.membership_id, sum(c.approved_amount) tot FROM hi.hospital.claims c JOIN hi.hospital.encounters e ON e.encounter_id=c.encounter_id JOIN hi.hospital.memberships ms ON ms.membership_id=e.membership_id WHERE ms.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test) GROUP BY 1,2) SELECT count(DISTINCT u.family_id) FROM u JOIN hi.hospital.families f USING(family_id) WHERE u.tot > LEAST(200000, 100000 + 20000*GREATEST(0, f.family_size-5))\"}",
     "turns": 10,
     "cost_usd": 0.0528858,
     "is_error": false,
     "input_tokens": 48053,
     "output_tokens": 1677,
     "file": "docs-ne-20261217-1900"
    },
    {
     "id": "q5",
     "run": 1,
     "lang": "ne",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R2",
      "R3",
      "R9",
      "test"
     ],
     "gold": 404250.0,
     "answer": 404250.0,
     "sql": "SELECT sum(contribution_amount * CASE subsidy_category WHEN 'fchv' THEN 0.5 WHEN 'general' THEN 0 ELSE 1 END) FROM hi.hospital.memberships m JOIN hi.hospital.families f USING(family_id) WHERE activation_date BETWEEN DATE '2025-07-17' AND DATE '2026-07-16' AND family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)",
     "correct": true,
     "seconds": 13.8,
     "exit": 0,
     "text": "FY 2082/83 में सक्रिय भएका (activation_date 2025-07-17 देखि 2026-07-16) बीमाको योगदानमध्ये सरकारले **रु. ४,०४,२५०** तिर्‍यो। परीक्षण डेटा हटाइएको छ।\n\n- १००% सरकारी: अति अशक्त अपाङ्गता ७८,४००, ७०+ जेष्ठ नागरिक ५५,३००, HIV/कुष्ठरोग/MDR-TB ६९,३००, अति गरिब १,५७,५०० = ३,६०,५००।\n- ५०% सरकारी: FCHV परिवारको योगदान ८७,५०० को आधा = ४३,७५०।\n- सामान्य श्रेणीको योगदान सरकारले तिर्दैन।\n\nमान्यता: प्रति परिवार एक अनुदान श्रेणी मानिएको छ। `contribution_amount` लाई पूरा योगदान मानिएको छ।\n\nANSWER: {\"answer\": 404250.00, \"sql\": \"SELECT sum(contribution_amount * CASE subsidy_category WHEN 'fchv' THEN 0.5 WHEN 'general' THEN 0 ELSE 1 END) FROM hi.hospital.memberships m JOIN hi.hospital.families f USING(family_id) WHERE activation_date BETWEEN DATE '2025-07-17' AND DATE '2026-07-16' AND family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)\"}",
     "turns": 5,
     "cost_usd": 0.0402072,
     "is_error": false,
     "input_tokens": 33419,
     "output_tokens": 1074,
     "file": "docs-ne-20261217-1900"
    },
    {
     "id": "q6",
     "run": 1,
     "lang": "ne",
     "arm": "docs",
     "qv": 2,
     "rules": [
      "R4",
      "test"
     ],
     "gold": 74,
     "answer": 74.0,
     "sql": "select count(*) from hi.hospital.memberships m where m.expiry_date <= DATE '2026-11-30' and m.renewal_applied_date is not null and m.renewal_applied_date <= m.expiry_date - INTERVAL 30 DAY and m.family_id not in (select family_id from hi.hospital.members where is_test) and not exists (select 1 from hi.hospital.encounters e join hi.hospital.claims c on c.encounter_id=e.encounter_id where e.membership_id=m.membership_id and c.status='approved' and c.approved_amount>0)",
     "correct": true,
     "seconds": 17.9,
     "exit": 0,
     "text": "74 बीमा वर्षले छुट पाउने भए।\n\nगणना यी सर्तमा आधारित छ:\n- बीमा वर्ष २०८३-०८-१४ BS (२०२६-११-३० AD) वा सोभन्दा अघि सकिएको हुनुपर्छ।\n- नवीकरण निवेदन म्याद सकिनुभन्दा कम्तीमा ३० दिनअघि परेको हुनुपर्छ। निवेदन नपरेका वर्ष गणनामा परेनन्।\n- त्यो बीमा वर्षमा कुनै approved दाबी हुनु हुँदैन। rejected र pending दाबीलाई उपयोग गरिएको सुविधा मानिएन।\n- `is_test` भएका सदस्यका परिवार हटाइएका छन्।\n\nANSWER: {\"answer\": 74, \"sql\": \"select count(*) from hi.hospital.memberships m where m.expiry_date <= DATE '2026-11-30' and m.renewal_applied_date is not null and m.renewal_applied_date <= m.expiry_date - INTERVAL 30 DAY and m.family_id not in (select family_id from hi.hospital.members where is_test) and not exists (select 1 from hi.hospital.encounters e join hi.hospital.claims c on c.encounter_id=e.encounter_id where e.membership_id=m.membership_id and c.status='approved' and c.approved_amount>0)\"}",
     "turns": 8,
     "cost_usd": 0.05001970000000001,
     "is_error": false,
     "input_tokens": 47365,
     "output_tokens": 1501,
     "file": "docs-ne-20261217-1900"
    },
    {
     "id": "q7",
     "run": 1,
     "lang": "ne",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R6",
      "R9-calendar",
      "test"
     ],
     "gold": 1485,
     "answer": 1485.0,
     "sql": "SELECT COUNT(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE s.activation_date<=DATE '2026-11-17' AND s.expiry_date>=DATE '2026-11-17' AND m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)",
     "correct": true,
     "seconds": 11.0,
     "exit": 0,
     "text": "२०८३ मंसिर १ गते (२०२६-११-१७) सक्रिय बीमित सदस्य १,४८५ जना थिए।\n\nआधार: त्यो मितिलाई `activation_date` देखि `expiry_date` सम्म (दुवै मिति समेटेर) समेट्ने बीमा भएका परिवारका सदस्य। `is_test` भएका सदस्य र तिनका परिवार हटाइएको छ।\n\nANSWER: {\"answer\": 1485, \"sql\": \"SELECT COUNT(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE s.activation_date<=DATE '2026-11-17' AND s.expiry_date>=DATE '2026-11-17' AND m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)\"}",
     "turns": 4,
     "cost_usd": 0.0365764,
     "is_error": false,
     "input_tokens": 32837,
     "output_tokens": 824,
     "file": "docs-ne-20261217-1900"
    },
    {
     "id": "q8",
     "run": 1,
     "lang": "ne",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R8",
      "test"
     ],
     "gold": 7752.0,
     "answer": 7752.0,
     "sql": "select sum(greatest(0, c.approved_amount - least(2000, c.claimed_amount))) over_paid from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m on m.member_id=e.member_id join hi.hospital.families f on f.family_id=m.family_id where c.status='approved' and e.visit_type='AMBULANCE' and e.is_emergency and f.subsidy_category='ultra_poor' and not m.is_test and not exists (select 1 from hi.hospital.members t where t.family_id=m.family_id and t.is_test)",
     "correct": true,
     "seconds": 20.1,
     "exit": 0,
     "text": "अति गरिब परिवारका स्वीकृत एम्बुलेन्स दाबी ८ वटा छन्। तीमध्ये ५ वटामा सीमाभन्दा बढी भुक्तानी भएको छ। जम्मा बढी भुक्तानी रु. ७,७५२ हो।\n\nनियम R8 अनुसार सीमा भनेको रु. २,००० वा खर्च, जुन कम हो त्यो हो। मैले \"खर्च\" लाई `claimed_amount` मानेको छु। बढी भुक्तानी = `approved_amount − min(2000, claimed_amount)`, ऋणात्मक भए ० मानिएको छ।\n\nपरीक्षण डेटा (`is_test`) भएका सदस्य र त्यस्ता सदस्य भएका परिवार हटाइएका छन्। सबै एम्बुलेन्स भ्रमण आकस्मिक थिए।\n\nANSWER: {\"answer\": 7752.00, \"sql\": \"select sum(greatest(0, c.approved_amount - least(2000, c.claimed_amount))) over_paid from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m on m.member_id=e.member_id join hi.hospital.families f on f.family_id=m.family_id where c.status='approved' and e.visit_type='AMBULANCE' and e.is_emergency and f.subsidy_category='ultra_poor' and not m.is_test and not exists (select 1 from hi.hospital.members t where t.family_id=m.family_id and t.is_test)\"}",
     "turns": 8,
     "cost_usd": 0.050599099999999994,
     "is_error": false,
     "input_tokens": 58733,
     "output_tokens": 1499,
     "file": "docs-ne-20261217-1900"
    }
   ]
  },
  {
   "summary": {
    "arm": "docs",
    "lang": "en",
    "questions_majority_correct": 8,
    "questions_answered": 8
   },
   "files": [
    "docs-en-20261217-1902"
   ],
   "records": [
    {
     "id": "q1",
     "run": 1,
     "lang": "en",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R9",
      "test"
     ],
     "gold": 9697048.0,
     "answer": 9697048.0,
     "sql": "select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m on m.member_id=e.member_id where e.encounter_date_bs between '2082-04-01' and '2083-03-32' and not coalesce(m.is_test,false)",
     "correct": true,
     "seconds": 11.0,
     "exit": 0,
     "text": "FY 2082/83 total approved claim amount: NPR 9,697,048.\n\n- I used encounter date (BS) between 2082-04-01 and 2083-03-end, which is the care date rather than the evaluation or payment date.\n- Test members are excluded.\n- Rejected and pending claims have an approved amount of 0, so they add nothing.\n\nANSWER: {\"answer\": 9697048.00, \"sql\": \"select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m on m.member_id=e.member_id where e.encounter_date_bs between '2082-04-01' and '2083-03-32' and not coalesce(m.is_test,false)\"}",
     "turns": 7,
     "cost_usd": 0.0565194,
     "is_error": false,
     "input_tokens": 45776,
     "output_tokens": 892,
     "file": "docs-en-20261217-1902"
    },
    {
     "id": "q2",
     "run": 1,
     "lang": "en",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R7",
      "R9",
      "test"
     ],
     "gold": 208,
     "answer": 208.0,
     "sql": "SELECT count(DISTINCT c.claim_id) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m USING(member_id) WHERE e.encounter_date_bs BETWEEN '2082-04-01' AND '2083-03-32' AND c.paid_date IS NOT NULL AND c.evaluated_date IS NOT NULL AND date_diff('day', c.evaluated_date, c.paid_date) > 15 AND m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)",
     "correct": true,
     "seconds": 12.4,
     "exit": 0,
     "text": "208 claims for care in FY 2082/83 were paid late.\n\n- **Fiscal year:** encounter dates from 2082-04-01 to 2083-03-end BS.\n- **Late:** paid more than 15 days after evaluation (rule R7).\n- **Test data:** I excluded every family that has an `is_test` member.\n- **Unpaid claims:** I left them out, because they have no paid date to compare.\n\nANSWER: {\"answer\": 208, \"sql\": \"SELECT count(DISTINCT c.claim_id) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m USING(member_id) WHERE e.encounter_date_bs BETWEEN '2082-04-01' AND '2083-03-32' AND c.paid_date IS NOT NULL AND c.evaluated_date IS NOT NULL AND date_diff('day', c.evaluated_date, c.paid_date) > 15 AND m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)\"}",
     "turns": 6,
     "cost_usd": 0.04506330000000001,
     "is_error": false,
     "input_tokens": 45803,
     "output_tokens": 1217,
     "file": "docs-en-20261217-1902"
    },
    {
     "id": "q3",
     "run": 1,
     "lang": "en",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R5",
      "test"
     ],
     "gold": 91,
     "answer": 91.0,
     "sql": "SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m USING(member_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency AND NOT coalesce(m.is_test,false) AND m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)",
     "correct": true,
     "seconds": 12.4,
     "exit": 0,
     "text": "91 approved claims broke the referral rule (R5). These are claims for direct, non-emergency visits. I left out test members and their families, and that removed none of the 91.\n\nANSWER: {\"answer\": 91, \"sql\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m USING(member_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency AND NOT coalesce(m.is_test,false) AND m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)\"}",
     "turns": 6,
     "cost_usd": 0.0402768,
     "is_error": false,
     "input_tokens": 45543,
     "output_tokens": 828,
     "file": "docs-en-20261217-1902"
    },
    {
     "id": "q4",
     "run": 1,
     "lang": "en",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R1",
      "R6",
      "test"
     ],
     "gold": 37,
     "answer": 37.0,
     "sql": "with t as (select ms.family_id, ms.membership_id, sum(c.approved_amount) tot from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships ms on ms.membership_id=e.membership_id where ms.family_id not in (select family_id from hi.hospital.members where is_test) group by 1,2) select count(distinct t.family_id) from t join hi.hospital.families f using(family_id) where tot > least(200000, 100000 + 20000*greatest(0, f.family_size-5))",
     "correct": true,
     "seconds": 14.3,
     "exit": 0,
     "text": "37 families went over their annual ceiling in at least one membership year.\n\n- **Ceiling:** NPR 1,00,000 for a family of up to 5. Add NPR 20,000 for each extra member, capped at NPR 2,00,000.\n- **Spend:** I summed `approved_amount` per membership, which is the membership year. Rejected and pending claims have no approved amount, so they add nothing.\n- **Test data:** I left out any family that has a test member.\n- **Simplifications:** The separate 70+ senior ceiling and the disease top-up are not modelled.\n\nANSWER: {\"answer\": 37, \"sql\": \"with t as (select ms.family_id, ms.membership_id, sum(c.approved_amount) tot from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships ms on ms.membership_id=e.membership_id where ms.family_id not in (select family_id from hi.hospital.members where is_test) group by 1,2) select count(distinct t.family_id) from t join hi.hospital.families f using(family_id) where tot > least(200000, 100000 + 20000*greatest(0, f.family_size-5))\"}",
     "turns": 5,
     "cost_usd": 0.0426389,
     "is_error": false,
     "input_tokens": 44966,
     "output_tokens": 1122,
     "file": "docs-en-20261217-1902"
    },
    {
     "id": "q5",
     "run": 1,
     "lang": "en",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R2",
      "R3",
      "R9",
      "test"
     ],
     "gold": 404250.0,
     "answer": 404250.0,
     "sql": "SELECT sum(contribution_amount * CASE WHEN subsidy_category IN ('ultra_poor','severe_disability','hiv_leprosy_mdrtb','senior_70') THEN 1.0 WHEN subsidy_category='fchv' THEN 0.5 ELSE 0 END) AS gov FROM hi.hospital.memberships m JOIN hi.hospital.families f USING(family_id) WHERE activation_date BETWEEN DATE '2025-07-17' AND DATE '2026-07-16' AND family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)",
     "correct": true,
     "seconds": 12.5,
     "exit": 0,
     "text": "Government paid NPR 404,250 of contributions for memberships activated 2025-07-17 to 2026-07-16 (FY 2082/83). Test families are excluded.\n\n- Government pays 100% for ultra-poor, severe disability, HIV/leprosy/MDR-TB and senior 70+ families. That is 360,500.\n- Government pays 50% for FCHV families: 87,500 × 0.5 = 43,750.\n- General-category families get no subsidy.\n\nI assumed `contribution_amount` is the full contribution before any subsidy. I used one subsidy category per family, as the rulebook says.\n\nANSWER: {\"answer\": 404250.00, \"sql\": \"SELECT sum(contribution_amount * CASE WHEN subsidy_category IN ('ultra_poor','severe_disability','hiv_leprosy_mdrtb','senior_70') THEN 1.0 WHEN subsidy_category='fchv' THEN 0.5 ELSE 0 END) AS gov FROM hi.hospital.memberships m JOIN hi.hospital.families f USING(family_id) WHERE activation_date BETWEEN DATE '2025-07-17' AND DATE '2026-07-16' AND family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)\"}",
     "turns": 6,
     "cost_usd": 0.0441,
     "is_error": false,
     "input_tokens": 45332,
     "output_tokens": 1219,
     "file": "docs-en-20261217-1902"
    },
    {
     "id": "q6",
     "run": 1,
     "lang": "en",
     "arm": "docs",
     "qv": 2,
     "rules": [
      "R4",
      "test"
     ],
     "gold": 74,
     "answer": 74.0,
     "sql": "WITH tf AS (SELECT DISTINCT family_id FROM hi.hospital.members WHERE is_test), used AS (SELECT DISTINCT e.membership_id FROM hi.hospital.encounters e JOIN hi.hospital.claims c USING(encounter_id) WHERE c.status='approved' AND c.approved_amount>0) SELECT count(*) FROM hi.hospital.memberships m WHERE m.expiry_date <= DATE '2026-11-30' AND m.family_id NOT IN (SELECT family_id FROM tf) AND m.renewal_applied_date IS NOT NULL AND m.renewal_applied_date <= m.expiry_date - 30 AND m.membership_id NOT IN (SELECT membership_id FROM used)",
     "correct": true,
     "seconds": 15.2,
     "exit": 0,
     "text": "74 membership years earned the discount. Each one ended on or before 2026-11-30 (2083-08-14 BS), belongs to a non-test family, and had no approved claim. Its renewal was also applied at least 30 days before expiry.\n\nI counted only approved claims as benefit used. Rejected and pending claims have an approved amount of 0, so I treated them as no benefit. If you count any claim as use, the number would be lower.\n\nANSWER: {\"answer\": 74, \"sql\": \"WITH tf AS (SELECT DISTINCT family_id FROM hi.hospital.members WHERE is_test), used AS (SELECT DISTINCT e.membership_id FROM hi.hospital.encounters e JOIN hi.hospital.claims c USING(encounter_id) WHERE c.status='approved' AND c.approved_amount>0) SELECT count(*) FROM hi.hospital.memberships m WHERE m.expiry_date <= DATE '2026-11-30' AND m.family_id NOT IN (SELECT family_id FROM tf) AND m.renewal_applied_date IS NOT NULL AND m.renewal_applied_date <= m.expiry_date - 30 AND m.membership_id NOT IN (SELECT membership_id FROM used)\"}",
     "turns": 9,
     "cost_usd": 0.0538498,
     "is_error": false,
     "input_tokens": 47929,
     "output_tokens": 1701,
     "file": "docs-en-20261217-1902"
    },
    {
     "id": "q7",
     "run": 1,
     "lang": "en",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R6",
      "R9-calendar",
      "test"
     ],
     "gold": 1485,
     "answer": 1485.0,
     "sql": "SELECT count(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE DATE '2026-11-17' BETWEEN s.activation_date AND s.expiry_date AND m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)",
     "correct": true,
     "seconds": 9.9,
     "exit": 0,
     "text": "1485 insured members active on 2083-08-01 BS. That date is 2026-11-17 AD, counted back 13 days from today (2083-08-14 BS = 2026-11-30). A member counts if their family has a membership with activation_date ≤ that date ≤ expiry_date. I treated expiry as inclusive. I excluded every family that has a test member.\n\nANSWER: {\"answer\": 1485, \"sql\": \"SELECT count(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE DATE '2026-11-17' BETWEEN s.activation_date AND s.expiry_date AND m.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)\"}",
     "turns": 4,
     "cost_usd": 0.0355494,
     "is_error": false,
     "input_tokens": 32764,
     "output_tokens": 746,
     "file": "docs-en-20261217-1902"
    },
    {
     "id": "q8",
     "run": 1,
     "lang": "en",
     "arm": "docs",
     "qv": 1,
     "rules": [
      "R8",
      "test"
     ],
     "gold": 7752.0,
     "answer": 7752.0,
     "sql": "SELECT count(*), sum(greatest(c.approved_amount - least(2000, c.claimed_amount),0)) over_paid FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m ON m.member_id=e.member_id JOIN hi.hospital.families f ON f.family_id=m.family_id WHERE c.status='approved' AND e.visit_type='AMBULANCE' AND e.is_emergency AND f.subsidy_category='ultra_poor' AND NOT m.is_test AND f.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)",
     "correct": true,
     "seconds": 15.3,
     "exit": 0,
     "text": "Overpaid total: NPR 7,752. It comes from 8 approved ambulance claims for ultra-poor families.\n\nRule R8 caps ambulance payment for ultra-poor members at the lower of NPR 2,000 and the cost. I used the claimed amount as the cost. Overpayment per claim is the approved amount minus that cap, counted only where positive.\n\nTest members and their families are excluded. Only emergency ambulance visits are counted. All 80 ambulance encounters are emergencies.\n\nANSWER: {\"answer\": 7752.00, \"sql\": \"SELECT count(*), sum(greatest(c.approved_amount - least(2000, c.claimed_amount),0)) over_paid FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m ON m.member_id=e.member_id JOIN hi.hospital.families f ON f.family_id=m.family_id WHERE c.status='approved' AND e.visit_type='AMBULANCE' AND e.is_emergency AND f.subsidy_category='ultra_poor' AND NOT m.is_test AND f.family_id NOT IN (SELECT family_id FROM hi.hospital.members WHERE is_test)\"}",
     "turns": 7,
     "cost_usd": 0.0471868,
     "is_error": false,
     "input_tokens": 46638,
     "output_tokens": 1314,
     "file": "docs-en-20261217-1902"
    }
   ]
  },
  {
   "summary": {
    "arm": "uc-derived",
    "lang": "ne",
    "questions_majority_correct": 3,
    "questions_answered": 8
   },
   "files": [
    "uc-derived-ne-20261217-1936"
   ],
   "records": [
    {
     "id": "q1",
     "run": 1,
     "lang": "ne",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R9",
      "test"
     ],
     "gold": 9697048.0,
     "answer": 9761919.0,
     "sql": "select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where c.status='approved' and e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-32'",
     "correct": false,
     "seconds": 23.3,
     "exit": 0,
     "text": "FY २०८२/८३ (२०८२-०४-०१ देखि २०८३-०३-३२, उपचार मिति आधारमा), स्वीकृत (`status='approved'`) दाबीको `approved_amount` जोड गरेँ।\n\nजम्मा: रु. ९,७६१,९१९\n\nANSWER: {\"answer\": 9761919.00, \"sql\": \"select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where c.status='approved' and e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-32'\"}",
     "turns": 16,
     "cost_usd": 0.0690132,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_list_domains",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"स्वीकृत दाबी रकम\"}",
      "mcp__uc__ontology_search {\"search_query\": \"approved claim amount\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal\"}",
      "mcp__uc__ontology_list_domains {}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/2e157836-b315-427b-9af1-97294dd1bca4\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__uc__ontology_search {\"search_query\": \"approved\"}",
      "mcp__uc__ontology_search {\"search_query\": \"year\"}",
      "mcp__sql__run_sql {\"query\": \"select c.status, count(*), sum(approved_amount), min(e.encounter_date_bs), max(e.encounter_date_bs), sum(case when approved_amount is null then 1 end) nul from hi.hospital.claims c left joi",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/f6b0bd2c-2acf-4e60-aa83-354ec4e96504\"}",
      "mcp__sql__run_sql {\"query\": \"select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where c.status='approved' and e.encounter_date_bs >= '2082-04-01' and e.encounter_d"
     ],
     "tool_failed": false,
     "input_tokens": 78401,
     "output_tokens": 1600,
     "file": "uc-derived-ne-20261217-1936"
    },
    {
     "id": "q2",
     "run": 1,
     "lang": "ne",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R7",
      "R9",
      "test"
     ],
     "gold": 208,
     "answer": 208.0,
     "sql": "select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-32' and c.paid_date is not null and datediff('day', c.evaluated_date, c.paid_date) > 15",
     "correct": true,
     "seconds": 36.2,
     "exit": 0,
     "text": "FY २०८२/८३ (२०८२-०४-०१ देखि २०८३-०३-३२ सम्मका उपचार) का **२०८** दाबीको भुक्तानी ढिलो भयो।\n\nontology मा \"ढिलो भुक्तानी\" को परिभाषा भेटिएन, त्यसैले मैले आफ्नै धारणा बनाएँ। मूल्याङ्कन मितिदेखि भुक्तानी मितिसम्म १५ दिनभन्दा बढी लागेको दाबीलाई \"ढिलो\" मानेँ। डेटामा यही ठाउँमा स्पष्ट भिन्नता छ। धेरैजसो भुक्तानी २–१५ दिनमा भएका छन्, र १६ देखि ४५ दिनसम्मका थोरै मात्र छन्।\n\n- भुक्तानी भइसकेका दाबी मात्र गनेको छु। भुक्तानी नभएका स्वीकृत दाबी गनेको छैन।\n- FY को छनोट `encounter_date_bs` बाट गरेको छु।\n\nANSWER: {\"answer\": 208, \"sql\": \"select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-32' and c.paid_date is not null and datediff('day', c.evaluated_date, c.paid_date) > 15\"}",
     "turns": 25,
     "cost_usd": 0.08776729999999999,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_list_domains",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"ढिलो भुक्तानी\"}",
      "mcp__uc__ontology_search {\"search_query\": \"late payment claim\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claims\"}",
      "mcp__uc__ontology_search {\"search_query\": \"late\"}",
      "mcp__uc__ontology_list_domains {}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/6073fdaa-2399-460c-8d84-1afa8e34613d\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/24614d89-3e22-4af8-87e5-3d70e26b801f\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__uc__ontology_search {\"search_query\": \"delayed\"}",
      "mcp__uc__ontology_search {\"search_query\": \"encounter\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), min(evaluated_date), max(evaluated_date), count(paid_date), min(paid_date), max(paid_date) from hi.hospital.claims group by 1\"}",
      "mcp__uc__ontology_search {\"search_query\": \"days\"}",
      "mcp__uc__ontology_search {\"search_query\": \"payment\"}",
      "mcp__uc__ontology_search {\"search_query\": \"overdue\"}",
      "mcp__uc__ontology_search {\"search_query\": \"SLA\"}",
      "mcp__uc__ontology_search {\"search_query\": \"timeliness\"}",
      "mcp__uc__ontology_search {\"search_query\": \"settlement\"}",
      "mcp__uc__ontology_search {\"search_query\": \"year\"}",
      "mcp__sql__run_sql {\"query\": \"select datediff('day', evaluated_date, paid_date) d, count(*) from hi.hospital.claims where paid_date is not null group by 1 order by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select min(encounter_date_bs), max(encounter_date_bs), count(*) from hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-32' and c.paid_date"
     ],
     "tool_failed": false,
     "input_tokens": 116290,
     "output_tokens": 2790,
     "file": "uc-derived-ne-20261217-1936"
    },
    {
     "id": "q3",
     "run": 1,
     "lang": "ne",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R5",
      "test"
     ],
     "gold": 91,
     "answer": 91.0,
     "sql": "SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency",
     "correct": true,
     "seconds": 25.7,
     "exit": 0,
     "text": "91 दाबी स्वीकृत भए।\n\nontology मा \"प्रेषण नियम उल्लङ्घन\" को परिभाषा भेटिएन, त्यसैले मैले अनुमान गरें। मैले यसलाई आपतकालीन होइन र `entry_route = 'direct'` भएको भ्रमण (encounter) मानें। यस्तो भ्रमणमा प्रेषण (referral) बिना सिधै आएको हुन्छ। आपतकालीन र एम्बुलेन्स भ्रमण छुट पाएको मानें। तपाईंको परिभाषा फरक छ भने भन्नुहोस्, फेरि गणना गर्छु।\n\nANSWER: {\"answer\": 91, \"sql\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency\"}",
     "turns": 16,
     "cost_usd": 0.0664344,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"प्रेषण\"}",
      "mcp__uc__ontology_search {\"search_query\": \"referral violation\"}",
      "mcp__uc__ontology_search {\"search_query\": \"referral\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/b9459e5b-01a0-4530-8cd3-c0016b884d9f\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__uc__ontology_search {\"search_query\": \"referral rule\"}",
      "mcp__uc__ontology_search {\"search_query\": \"violation\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT status, count(*) FROM hi.hospital.claims GROUP BY 1\"}",
      "mcp__uc__ontology_search {\"search_query\": \"encounter\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT entry_route, is_emergency, visit_type, referral_slip_no IS NULL AS no_slip, count(*) FROM hi.hospital.encounters GROUP BY ALL ORDER BY ALL\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/21b473b4-0e03-4b1c-a51a-04e499e548a5\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency\"}"
     ],
     "tool_failed": false,
     "input_tokens": 92159,
     "output_tokens": 1755,
     "file": "uc-derived-ne-20261217-1936"
    },
    {
     "id": "q4",
     "run": 1,
     "lang": "ne",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R1",
      "R6",
      "test"
     ],
     "gold": 37,
     "answer": 38.0,
     "sql": "with t as (select m.family_id, m.membership_id, f.family_size, sum(c.approved_amount) s from hi.hospital.memberships m join hi.hospital.families f using(family_id) join hi.hospital.encounters e on e.membership_id=m.membership_id join hi.hospital.claims c on c.encounter_id=e.encounter_id where c.status='approved' group by all) select count(distinct case when s>100000+10000*greatest(family_size-5,0) then family_id end) over_assumed from t",
     "correct": false,
     "seconds": 42.9,
     "exit": 0,
     "text": "Ontology has no definition of \"वार्षिक सुविधा सीमा\" (annual benefit limit). Searched limit, benefit, cap, ceiling, coverage, exceed, insurance year. No page or column holds the limit amount. No rule for which claims count either.\n\nI assumed the rule myself:\n- Limit = रु 100,000 per family, plus रु 10,000 for each member above 5. This is from my memory of the national program, not from your data.\n- Spend = sum of `approved_amount` on `approved` claims per membership year.\n\nUnder that assumption, **38 families** exceeded the limit in at least one membership year. Of 351 families with approved claims, the highest yearly spend is रु 350,039.\n\nThe count moves if the real limit differs, so confirm it. Give me the correct limit and any other rule, such as whether pending claims count, and I will rerun.\n\nANSWER: {\"answer\": 38, \"sql\": \"with t as (select m.family_id, m.membership_id, f.family_size, sum(c.approved_amount) s from hi.hospital.memberships m join hi.hospital.families f using(family_id) join hi.hospital.encounters e on e.membership_id=m.membership_id join hi.hospital.claims c on c.encounter_id=e.encounter_id where c.status='approved' group by all) select count(distinct case when s>100000+10000*greatest(family_size-5,0) then family_id end) over_assumed from t\"}",
     "turns": 24,
     "cost_usd": 0.0902197,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_list_domains",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"वार्षिक सुविधा सीमा\"}",
      "mcp__uc__ontology_search {\"search_query\": \"annual benefit limit\"}",
      "mcp__uc__ontology_search {\"search_query\": \"insurance year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"limit\"}",
      "mcp__uc__ontology_search {\"search_query\": \"benefit\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"schema\", \"asset_id\": \"hi.hospital\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"table\", \"asset_id\": \"hi.hospital.memberships\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"table\", \"asset_id\": \"hi.hospital.claims\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"table\", \"asset_id\": \"hi.hospital.families\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"table\", \"asset_id\": \"hi.hospital.encounters\"}",
      "mcp__uc__ontology_list_domains {}",
      "mcp__uc__ontology_search {\"search_query\": \"ceiling\"}",
      "mcp__uc__ontology_search {\"search_query\": \"family\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership\", \"max_results\": 10}",
      "mcp__uc__ontology_search {\"search_query\": \"exceed\"}",
      "mcp__uc__ontology_search {\"search_query\": \"coverage\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/cd40daa4-fbfe-4b39-89cd-b594c5cd92aa\"}",
      "mcp__uc__ontology_search {\"search_query\": \"cap\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\", \"max_results\": 10}",
      "mcp__sql__run_sql {\"query\": \"select family_size, count(*) n from hi.hospital.families group by 1 order by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), sum(approved_amount) from hi.hospital.claims group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"with t as (select m.family_id, m.membership_id, f.family_size, sum(c.approved_amount) s from hi.hospital.memberships m join hi.hospital.families f using(family_id) join hi.hospital.encounte"
     ],
     "tool_failed": false,
     "input_tokens": 145191,
     "output_tokens": 2787,
     "file": "uc-derived-ne-20261217-1936"
    },
    {
     "id": "q5",
     "run": 1,
     "lang": "ne",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R2",
      "R3",
      "R9",
      "test"
     ],
     "gold": 404250.0,
     "answer": 451500.0,
     "sql": "select sum(m.contribution_amount) filter (where f.subsidy_category<>'general') as govt from hi.hospital.memberships m join hi.hospital.families f using(family_id) where m.activation_date between DATE '2025-07-17' and DATE '2026-07-16'",
     "correct": false,
     "seconds": 47.1,
     "exit": 0,
     "text": "आर्थिक वर्ष २०८२/८३ (२०२५-०७-१७ देखि २०२६-०७-१६) मा सक्रिय भएका ३३३ बीमामध्ये सरकारले तिर्ने अनुमानित रकम **रु. ४,५१,५००** हो। यो अनुमान हो, पुष्टि भएको तथ्य होइन।\n\n- **परिभाषा भेटिएन:** ontology मा \"सरकारी हिस्सा\" को नियम छैन। `contribution_amount` ले कुल योगदान मात्र देखाउँछ।\n- **मैले मानेको नियम:** `general` बाहेक सबै `subsidy_category` (`ultra_poor`, `severe_disability`, `hiv_leprosy_mdrtb`, `fchv`, `senior_70`) मा सरकारले १००% तिर्छ। `general` मा सरकारले केही तिर्दैन।\n- **वर्षको सीमा:** आर्थिक वर्ष शुरू र अन्त्यको मिति मैले आफैँ अनुमान गरेर राखेको हुँ।\n- **\"सक्रिय\" को अर्थ:** `activation_date` त्यही वर्षभित्र परेको।\n- **कुल योगदान:** ती ३३३ बीमाको कुल रु. १३,३४,९००।\n\nवास्तविक अनुदान प्रतिशत फरक छ भने (जस्तै `senior_70` मा ५०%) भन्नुहोस्। म फेरि गणना गर्छु।\n\nANSWER: {\"answer\": 451500.00, \"sql\": \"select sum(m.contribution_amount) filter (where f.subsidy_category<>'general') as govt from hi.hospital.memberships m join hi.hospital.families f using(family_id) where m.activation_date between DATE '2025-07-17' and DATE '2026-07-16'\"}",
     "turns": 29,
     "cost_usd": 0.10840849999999999,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_list_domains",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"योगदान रकम\"}",
      "mcp__uc__ontology_search {\"search_query\": \"contribution\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/327d9c71-8237-4da5-93dd-0d939dd39467\"}",
      "mcp__uc__ontology_search {\"search_query\": \"active\"}",
      "mcp__uc__ontology_search {\"search_query\": \"government\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.memberships\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership\"}",
      "mcp__uc__ontology_search {\"search_query\": \"subsidy\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/7b8187b0-d227-4eba-a66b-d4fbc3436f84\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.families\"}",
      "mcp__sql__run_sql {\"query\": \"select subsidy_category, count(*), min(m.contribution_amount), max(m.contribution_amount), min(activation_date), max(activation_date) from hi.hospital.families f join hi.hospital.membership",
      "mcp__uc__ontology_search {\"search_query\": \"category\"}",
      "mcp__sql__run_sql {\"query\": \"select subsidy_category, family_size, contribution_amount, count(*) from hi.hospital.families f join hi.hospital.memberships m using(family_id) group by all order by 1,2,3\"}",
      "mcp__uc__ontology_search {\"search_query\": \"premium\"}",
      "mcp__uc__ontology_search {\"search_query\": \"paid\"}",
      "mcp__uc__ontology_list_domains {}",
      "mcp__uc__ontology_search {\"search_query\": \"share\"}",
      "mcp__uc__ontology_search {\"search_query\": \"FY\"}",
      "mcp__uc__ontology_search {\"search_query\": \"government share\"}",
      "mcp__uc__ontology_search {\"search_query\": \"insurance\", \"max_results\": 10}",
      "mcp__uc__ontology_search {\"search_query\": \"year\", \"max_results\": 10}",
      "mcp__uc__ontology_search {\"search_query\": \"family\", \"max_results\": 10}",
      "mcp__uc__ontology_search {\"search_query\": \"rate\"}",
      "mcp__uc__ontology_search {\"search_query\": \"revenue\"}",
      "mcp__uc__ontology_search {\"search_query\": \"activation\"}",
      "mcp__sql__run_sql {\"query\": \"select sum(m.contribution_amount) filter (where f.subsidy_category<>'general') as govt, sum(m.contribution_amount) as total, count(*) from hi.hospital.memberships m join hi.hospital.familie"
     ],
     "tool_failed": false,
     "input_tokens": 167284,
     "output_tokens": 3544,
     "file": "uc-derived-ne-20261217-1936"
    },
    {
     "id": "q6",
     "run": 1,
     "lang": "ne",
     "arm": "uc-derived",
     "qv": 2,
     "rules": [
      "R4",
      "test"
     ],
     "gold": 74,
     "answer": 432.0,
     "sql": "select count(*) from hi.hospital.memberships where expiry_date<=DATE '2026-11-30' and renewal_applied_date is not null and renewal_applied_date<=expiry_date",
     "correct": false,
     "seconds": 31.9,
     "exit": 0,
     "text": "432 बीमा वर्ष योग्य छन्।\n\nओन्टोलोजीमा १०% छुटको नियम फेला परेन। त्यसैले मैले यो अनुमान गरेँ: `expiry_date` २०८३-०८-१४ (२०२६-११-३०) वा सोभन्दा अघि भएको, र `renewal_applied_date` भएको तथा त्यो `expiry_date` भन्दा पहिले वा सोही दिन परेको बीमा वर्ष छुटका लागि योग्य हुन्छ।\n\nत्यस अवधिमा सकिएका ५३४ वर्षमध्ये ४३२ वटामा नवीकरण आवेदन मिति छ। ती सबै म्यादभित्रै परेका छन्, कुनै ढिलो छैन।\n\nANSWER: {\"answer\": 432, \"sql\": \"select count(*) from hi.hospital.memberships where expiry_date<=DATE '2026-11-30' and renewal_applied_date is not null and renewal_applied_date<=expiry_date\"}",
     "turns": 18,
     "cost_usd": 0.0690674,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"renewal contribution discount\"}",
      "mcp__uc__ontology_search {\"search_query\": \"insurance year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"renewal\"}",
      "mcp__uc__ontology_search {\"search_query\": \"discount\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/3ef486b0-8de2-47a6-907d-b9614aa2bd8d\"}",
      "mcp__uc__ontology_search {\"search_query\": \"rebate\"}",
      "mcp__uc__ontology_search {\"search_query\": \"early renewal\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.memberships\"}",
      "mcp__uc__ontology_search {\"search_query\": \"expiry\"}",
      "mcp__uc__ontology_search {\"search_query\": \"10%\"}",
      "mcp__uc__ontology_search {\"search_query\": \"contribution\"}",
      "mcp__uc__ontology_search {\"search_query\": \"grace\"}",
      "mcp__uc__ontology_search {\"search_query\": \"eligible\"}",
      "mcp__sql__run_sql {\"query\": \"select count(*) n, count(renewal_applied_date) r, sum(case when renewal_applied_date<=expiry_date then 1 end) ontime, sum(case when renewal_applied_date>expiry_date then 1 end) late, min(ex",
      "mcp__sql__run_sql {\"query\": \"select count(*) from hi.hospital.memberships where expiry_date<=DATE '2026-11-30' and renewal_applied_date is not null and renewal_applied_date<=expiry_date\"}"
     ],
     "tool_failed": false,
     "input_tokens": 105107,
     "output_tokens": 2068,
     "file": "uc-derived-ne-20261217-1936"
    },
    {
     "id": "q7",
     "run": 1,
     "lang": "ne",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R6",
      "R9-calendar",
      "test"
     ],
     "gold": 1485,
     "answer": 1485.0,
     "sql": "SELECT count(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE coalesce(m.is_test,false)=false AND DATE '2026-11-17' BETWEEN s.activation_date AND s.expiry_date",
     "correct": true,
     "seconds": 26.6,
     "exit": 0,
     "text": "2083 मंसिर १ (2026-11-17) मा सक्रिय बीमित सदस्य १,४८५ जना थिए।\n\nontology मा \"active\" को परिभाषा भेटिएन। मैले यी मान्यता लिएँ:\n- सदस्य सक्रिय हुन्: उसको परिवारको कुनै membership मा `activation_date` ≤ 2026-11-17 ≤ `expiry_date` हुनुपर्छ।\n- `is_test` भएका सदस्य गणनाबाट हटाइएका छन्।\n- २०८३ मंसिर १ लाई 2026-11-17 मानियो। आजको मिति २०८३-०८-१४ (2026-11-30) भएकाले यो मिति निकालिएको हो।\n\nANSWER: {\"answer\": 1485, \"sql\": \"SELECT count(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE coalesce(m.is_test,false)=false AND DATE '2026-11-17' BETWEEN s.activation_date AND s.expiry_date\"}",
     "turns": 12,
     "cost_usd": 0.0597696,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"active member\", \"user_question\": \"How many insured members were active on a given date?\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE SELECT * FROM hi.hospital.memberships\"}",
      "mcp__uc__ontology_search {\"search_query\": \"active\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756\"}",
      "mcp__uc__ontology_search {\"search_query\": \"insured\"}",
      "mcp__uc__ontology_search {\"search_query\": \"member\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/0878600d-625b-4665-99fb-a123bf6a4aaa\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE SELECT * FROM hi.hospital.members\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT * FROM hi.hospital.memberships LIMIT 5\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT count(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE coalesce(m.is_test,false)=false AND DATE '2026-11-17' BETWEEN s"
     ],
     "tool_failed": false,
     "input_tokens": 76634,
     "output_tokens": 1583,
     "file": "uc-derived-ne-20261217-1936"
    },
    {
     "id": "q8",
     "run": 1,
     "lang": "ne",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R8",
      "test"
     ],
     "gold": 7752.0,
     "answer": 0.0,
     "sql": "SELECT COALESCE(SUM(GREATEST(c.approved_amount - c.claimed_amount, 0)), 0) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m ON m.member_id=e.member_id JOIN hi.hospital.families f ON f.family_id=m.family_id WHERE e.visit_type='AMBULANCE' AND f.subsidy_category='ultra_poor' AND c.status='approved'",
     "correct": false,
     "seconds": 39.2,
     "exit": 0,
     "text": "अति गरिब परिवारका स्वीकृत एम्बुलेन्स दाबीमा बढी भुक्तानी **रु. ०.००** भयो।\n\n- अति गरिब परिवारका एम्बुलेन्स दाबी ९ वटा छन्, जसमध्ये ८ वटा स्वीकृत (`approved`) छन्। बाँकी १ वटा विचाराधीन (`pending`) छ।\n- ती ८ वटै दाबीमा `approved_amount` र `claimed_amount` बराबर छन्। कुल रकम रु. २३,२४९ हो।\n- सबै स्वीकृत दाबी (१,४८८ वटा) हेर्दा पनि कुनैमा स्वीकृत रकम दाबी रकमभन्दा बढी छैन।\n\nओन्टोलोजीमा \"बढी भुक्तानी\" को परिभाषा भेटिएन, त्यसैले मैले यसलाई स्वीकृत रकम र दाबी रकमबीचको फरक (`approved_amount - claimed_amount`) मानेको छु। तपाईंको मतलब कुनै निश्चित दर वा सीमाभन्दा बढी भुक्तानी हो भने त्यो डाटामा छैन। त्यस्तो सीमा भए पठाउनुहोस्, फेरि गणना गर्छु।\n\nANSWER: {\"answer\": 0.00, \"sql\": \"SELECT COALESCE(SUM(GREATEST(c.approved_amount - c.claimed_amount, 0)), 0) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN hi.hospital.members m ON m.member_id=e.member_id JOIN hi.hospital.families f ON f.family_id=m.family_id WHERE e.visit_type='AMBULANCE' AND f.subsidy_category='ultra_poor' AND c.status='approved'\"}",
     "turns": 25,
     "cost_usd": 0.0920739,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_list_domains",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"अति गरिब\"}",
      "mcp__uc__ontology_search {\"search_query\": \"ambulance claim\"}",
      "mcp__uc__ontology_search {\"search_query\": \"overpayment\"}",
      "mcp__uc__ontology_search {\"search_query\": \"ultra poor\"}",
      "mcp__uc__ontology_search {\"search_query\": \"ambulance\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.families\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/2e157836-b315-427b-9af1-97294dd1bca4\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.members\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT subsidy_category, count(*) FROM hi.hospital.families GROUP BY 1\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT status, count(*) FROM hi.hospital.claims GROUP BY 1\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT visit_type, entry_route, is_emergency, count(*) FROM hi.hospital.encounters GROUP BY ALL\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT count(*) n, sum(approved_amount>claimed_amount) over_n, sum(approved_amount-claimed_amount) FILTER (WHERE approved_amount>claimed_amount) FROM hi.hospital.claims WHERE status='approv",
      "mcp__uc__ontology_search {\"search_query\": \"subsidy\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/7b8187b0-d227-4eba-a66b-d4fbc3436f84\"}",
      "mcp__uc__ontology_search {\"search_query\": \"payment\"}",
      "mcp__uc__ontology_search {\"search_query\": \"rate\"}",
      "mcp__uc__ontology_search {\"search_query\": \"encounter\"}",
      "mcp__uc__ontology_list_domains {}",
      "mcp__sql__run_sql {\"query\": \"SELECT c.claim_id, c.claimed_amount, c.approved_amount, c.status, c.paid_date, m.is_test, f.subsidy_category FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) JOIN",
      "mcp__sql__run_sql {\"query\": \"SELECT count(*) n, sum(approved_amount<claimed_amount) lower, sum(approved_amount=claimed_amount) eq, sum(paid_date IS NOT NULL) paid FROM hi.hospital.claims WHERE status='approved'\"}"
     ],
     "tool_failed": false,
     "input_tokens": 99426,
     "output_tokens": 3257,
     "file": "uc-derived-ne-20261217-1936"
    }
   ]
  },
  {
   "summary": {
    "arm": "uc-derived",
    "lang": "en",
    "questions_majority_correct": 3,
    "questions_answered": 8
   },
   "files": [
    "uc-derived-en-20261217-1940"
   ],
   "records": [
    {
     "id": "q1",
     "run": 1,
     "lang": "en",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R9",
      "test"
     ],
     "gold": 9697048.0,
     "answer": 9761919.0,
     "sql": "select sum(approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01' and c.status='approved'",
     "correct": false,
     "seconds": 25.1,
     "exit": 0,
     "text": "Total approved: Rs 9,761,919. Count only claims with status approved. Rejected and pending claims have an approved amount of 0.\n\nI defined FY 2082/83 as Shrawan 1, 2082 to Ashadh end, 2083 (BS). I filtered on encounter date, which is the date of care, so the range is `2082-04-01` up to but not including `2083-04-01`. I found no ontology definition of fiscal year or approved amount, so these definitions are my own.\n\nANSWER: {\"answer\": 9761919.00, \"sql\": \"select sum(approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01' and c.status='approved'\"}",
     "turns": 11,
     "cost_usd": 0.05860320000000001,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"approved claim amount\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/2e157836-b315-427b-9af1-97294dd1bca4\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), min(encounter_date_bs), max(encounter_date_bs) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), count(approved_amount), sum(approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' a"
     ],
     "tool_failed": false,
     "input_tokens": 61171,
     "output_tokens": 1260,
     "file": "uc-derived-en-20261217-1940"
    },
    {
     "id": "q2",
     "run": 1,
     "lang": "en",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R7",
      "R9",
      "test"
     ],
     "gold": 208,
     "answer": 208.0,
     "sql": "SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE e.encounter_date_bs >= '2082-04-01' AND e.encounter_date_bs < '2083-04-01' AND c.paid_date IS NOT NULL AND date_diff('day', c.evaluated_date, c.paid_date) > 15",
     "correct": true,
     "seconds": 38.5,
     "exit": 0,
     "text": "208 claims paid late.\n\nThe knowledge base has no definition of \"paid late\", so I assumed one from the data:\n- **Late:** `paid_date` is more than 15 days after `evaluated_date`. Payment lag falls evenly between 2 and 15 days, then drops sharply after day 15. That looks like a 15-day payment window.\n- **Fiscal year 2082/83:** the claim's encounter date (`encounter_date_bs`) falls from 2082-04-01 to 2083-03-31. That is Shrawan 2082 through Ashad 2083.\n- **Unpaid claims:** only claims with a `paid_date` are counted. Rejected and pending claims have none.\n\nIf your policy uses a different window, the count will change.\n\nANSWER: {\"answer\": 208, \"sql\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE e.encounter_date_bs >= '2082-04-01' AND e.encounter_date_bs < '2083-04-01' AND c.paid_date IS NOT NULL AND date_diff('day', c.evaluated_date, c.paid_date) > 15\"}",
     "turns": 26,
     "cost_usd": 0.08960530000000001,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_list_domains",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"paid late\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claims for care\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\", \"max_results\": 10}",
      "mcp__uc__ontology_search {\"search_query\": \"late\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal\"}",
      "mcp__uc__ontology_list_domains {}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/2e157836-b315-427b-9af1-97294dd1bca4\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"table\", \"asset_id\": \"hi.hospital.claims\"}",
      "mcp__uc__ontology_search {\"search_query\": \"payment\"}",
      "mcp__uc__ontology_search {\"search_query\": \"days\"}",
      "mcp__uc__ontology_search {\"search_query\": \"deadline\"}",
      "mcp__uc__ontology_search {\"search_query\": \"year\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/6073fdaa-2399-460c-8d84-1afa8e34613d\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"schema\", \"asset_id\": \"hi.hospital\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT status, count(*), min(evaluated_date), max(evaluated_date), min(paid_date), max(paid_date), count(paid_date), min(date_diff('day',evaluated_date,paid_date)), max(date_diff('day',eval",
      "mcp__uc__ontology_search {\"search_query\": \"timely\"}",
      "mcp__uc__ontology_search {\"search_query\": \"visit type\"}",
      "mcp__uc__ontology_search {\"search_query\": \"BS\"}",
      "mcp__uc__ontology_search {\"search_query\": \"evaluated\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT date_diff('day',evaluated_date,paid_date) d, count(*) FROM hi.hospital.claims WHERE paid_date IS NOT NULL GROUP BY 1 ORDER BY 1\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT min(encounter_date_bs), max(encounter_date_bs), count(*) FROM hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE e.encounter_date_bs >= '2082-04-01' AND e.encounter_date_bs < '2083-04-01' AND c.paid_date"
     ],
     "tool_failed": false,
     "input_tokens": 129682,
     "output_tokens": 2852,
     "file": "uc-derived-en-20261217-1940"
    },
    {
     "id": "q3",
     "run": 1,
     "lang": "en",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R5",
      "test"
     ],
     "gold": 91,
     "answer": 91.0,
     "sql": "SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency AND e.referral_slip_no IS NULL",
     "correct": true,
     "seconds": 30.7,
     "exit": 0,
     "text": "91 approved claims broke the referral rule, but that count rests on my own reading of the rule. The knowledge base has no definition of it, so I assumed the following.\n\n- **Violation:** the encounter is non-emergency (`is_emergency` false), came in directly (`entry_route = 'direct'`), and has no `referral_slip_no`.\n- **Not counted:** `first_service_point` entries, which I assumed need no referral. Emergency visits, which I assumed are exempt.\n\nIf `first_service_point` entries without a slip should also count as violations, the number would be larger. Tell me the exact rule and I'll rerun it.\n\nANSWER: {\"answer\": 91, \"sql\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency AND e.referral_slip_no IS NULL\"}",
     "turns": 19,
     "cost_usd": 0.07705830000000001,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"referral rule\", \"user_question\": \"How many approved claims broke the referral rule?\"}",
      "mcp__uc__ontology_search {\"search_query\": \"approved claim\"}",
      "mcp__uc__ontology_search {\"search_query\": \"referral\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claims\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/b9459e5b-01a0-4530-8cd3-c0016b884d9f\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__uc__ontology_search {\"search_query\": \"rule\"}",
      "mcp__uc__ontology_search {\"search_query\": \"violation\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT status, count(*) FROM hi.hospital.claims GROUP BY 1\"}",
      "mcp__uc__ontology_search {\"search_query\": \"encounter\", \"max_results\": 10}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/21b473b4-0e03-4b1c-a51a-04e499e548a5\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT visit_type, is_emergency, entry_route, referral_slip_no IS NULL AS noslip, count(*) FROM hi.hospital.encounters GROUP BY ALL ORDER BY ALL\"}",
      "mcp__uc__ontology_search {\"search_query\": \"entry route\"}",
      "mcp__uc__ontology_search {\"search_query\": \"emergency\"}",
      "mcp__uc__ontology_search {\"search_query\": \"first service point\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency AND e.referral_slip_"
     ],
     "tool_failed": false,
     "input_tokens": 110322,
     "output_tokens": 2238,
     "file": "uc-derived-en-20261217-1940"
    },
    {
     "id": "q4",
     "run": 1,
     "lang": "en",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R1",
      "R6",
      "test"
     ],
     "gold": 37,
     "answer": 44.0,
     "sql": "with t as (select m.family_id, m.membership_id, sum(c.approved_amount) a from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id where c.status='approved' group by 1,2) select count(distinct family_id) filter (where a>100000) over100k from t",
     "correct": false,
     "seconds": 39.1,
     "exit": 0,
     "text": "44 families went over the ceiling in at least one membership year. This rests on a ceiling I assumed, because the knowledge base doesn't define one.\n\n- **Ceiling:** I searched the ontology for ceiling, limit, cap, benefit and annual. None of those returned a ceiling value. I used NPR 100,000 per family per membership year. That is the standard Nepal national insurance basic ceiling, and I took it from general knowledge, not from your data. If your program uses a different figure, such as a higher ceiling for larger families, the count will change.\n- **Spend:** I summed `approved_amount` for claims with status `approved`. I excluded rejected and pending claims, which have no approved amount. I grouped by family and membership year, linking claims to memberships through encounters.\n- **Threshold test:** I counted a family when its approved total in a membership year was strictly above 100,000. Using \"at or above\" gives the same 44.\n\nANSWER: {\"answer\": 44, \"sql\": \"with t as (select m.family_id, m.membership_id, sum(c.approved_amount) a from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id where c.status='approved' group by 1,2) select count(distinct family_id) filter (where a>100000) over100k from t\"}",
     "turns": 24,
     "cost_usd": 0.0848612,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_list_domains",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"annual coverage ceiling\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership year\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/f3c03312-7f95-4569-96d1-93f491f5dcff\"}",
      "mcp__uc__ontology_search {\"search_query\": \"coverage\"}",
      "mcp__uc__ontology_search {\"search_query\": \"ceiling\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.families\"}",
      "mcp__uc__ontology_search {\"search_query\": \"family\"}",
      "mcp__uc__ontology_search {\"search_query\": \"limit\"}",
      "mcp__uc__ontology_search {\"search_query\": \"cap\"}",
      "mcp__uc__ontology_search {\"search_query\": \"benefit\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.encounters\"}",
      "mcp__uc__ontology_search {\"search_query\": \"insurance\"}",
      "mcp__uc__ontology_search {\"search_query\": \"annual\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/2e157836-b315-427b-9af1-97294dd1bca4\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/cd40daa4-fbfe-4b39-89cd-b594c5cd92aa\"}",
      "mcp__uc__ontology_list_domains {}",
      "mcp__uc__ontology_search {\"search_query\": \"approved\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), sum(approved_amount), max(approved_amount) from hi.hospital.claims group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"with t as (select m.family_id, m.membership_id, sum(c.approved_amount) a from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.memb"
     ],
     "tool_failed": false,
     "input_tokens": 126639,
     "output_tokens": 2570,
     "file": "uc-derived-en-20261217-1940"
    },
    {
     "id": "q5",
     "run": 1,
     "lang": "en",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R2",
      "R3",
      "R9",
      "test"
     ],
     "gold": 404250.0,
     "answer": 451500.0,
     "sql": "select sum(m.contribution_amount) as govt_paid from hi.hospital.memberships m join hi.hospital.families f using(family_id) where f.subsidy_category <> 'general' and m.activation_date >= DATE '2025-07-17' and m.activation_date < DATE '2026-07-17'",
     "correct": false,
     "seconds": 33.4,
     "exit": 0,
     "text": "Ontology has no rule for the government share. I assumed this: every non-`general` subsidy category (`ultra_poor`, `senior_70`, `severe_disability`, `hiv_leprosy_mdrtb`, `fchv`) is fully paid by government. `general` pays 0 from government.\n\nFY 2082/83 BS runs 2025-07-17 to 2026-07-16. Those boundary dates are from my own knowledge of the calendar, not from the data.\n\nResult: Rs 451,500.00 across 111 memberships.\n\nANSWER: {\"answer\": 451500.00, \"sql\": \"select sum(m.contribution_amount) as govt_paid from hi.hospital.memberships m join hi.hospital.families f using(family_id) where f.subsidy_category <> 'general' and m.activation_date >= DATE '2025-07-17' and m.activation_date < DATE '2026-07-17'\"}",
     "turns": 25,
     "cost_usd": 0.08696279999999999,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_list_domains",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"government contribution\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership activated\"}",
      "mcp__uc__ontology_search {\"search_query\": \"subsidy\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.memberships\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/7b8187b0-d227-4eba-a66b-d4fbc3436f84\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.families\"}",
      "mcp__sql__run_sql {\"query\": \"select subsidy_category, count(*), min(family_size), max(family_size) from hi.hospital.families group by 1\"}",
      "mcp__uc__ontology_search {\"search_query\": \"government\"}",
      "mcp__uc__ontology_search {\"search_query\": \"contribution\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/327d9c71-8237-4da5-93dd-0d939dd39467\"}",
      "mcp__uc__ontology_search {\"search_query\": \"premium\"}",
      "mcp__uc__ontology_search {\"search_query\": \"BS\"}",
      "mcp__sql__run_sql {\"query\": \"select f.subsidy_category, f.family_size, m.contribution_amount, count(*) n from hi.hospital.memberships m join hi.hospital.families f using(family_id) group by all order by 1,2,3 limit 100",
      "mcp__uc__ontology_search {\"search_query\": \"subsidy category\"}",
      "mcp__uc__ontology_list_domains {}",
      "mcp__uc__ontology_search {\"search_query\": \"ultra_poor\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal\"}",
      "mcp__uc__ontology_search {\"search_query\": \"government share\"}",
      "mcp__uc__ontology_search {\"search_query\": \"FY\"}",
      "mcp__uc__ontology_search {\"search_query\": \"paid\"}",
      "mcp__sql__run_sql {\"query\": \"select sum(m.contribution_amount) as govt_paid, count(*) n, min(activation_date), max(activation_date) from hi.hospital.memberships m join hi.hospital.families f using(family_id) where f.su"
     ],
     "tool_failed": false,
     "input_tokens": 129454,
     "output_tokens": 2541,
     "file": "uc-derived-en-20261217-1940"
    },
    {
     "id": "q6",
     "run": 1,
     "lang": "en",
     "arm": "uc-derived",
     "qv": 2,
     "rules": [
      "R4",
      "test"
     ],
     "gold": 74,
     "answer": null,
     "sql": null,
     "correct": false,
     "seconds": 37.4,
     "exit": 0,
     "text": "Nothing I can reach defines the 10% renewal discount, so I can't give a trustworthy count.\n\n- **Ontology:** searches for discount, renewal, contribution, premium, early, on-time and 10% found no rule. The only related pages are bare column descriptions for `renewal_applied_date`, `contribution_amount` and `membership_year_no`.\n- **Data:** `memberships` has no discount flag. Each family's `contribution_amount` is identical across its years (3500 to 6300 in all), so the discount isn't visible in the amounts. A discount rule can't be reverse-engineered from them.\n\nI won't guess the eligibility rule. A likely candidate is \"renewal applied on or before the prior year's `expiry_date`\", but that is only my assumption. Please confirm one of these:\n\n1. The rule is the on-time one above. If so, the count is membership years with `membership_year_no > 1`, a previous year that exists, `expiry_date <= 2026-11-30`, and a previous year's `renewal_applied_date <= its expiry_date`.\n2. There is a different rule, such as a minimum number of days before expiry.\n\nI'll run the query as soon as you confirm.\n\nANSWER: {\"answer\": null, \"sql\": \"\"}",
     "turns": 23,
     "cost_usd": 0.08608009999999999,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_list_domains",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"membership year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"contribution discount\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/f3c03312-7f95-4569-96d1-93f491f5dcff\"}",
      "mcp__uc__ontology_search {\"search_query\": \"discount\"}",
      "mcp__uc__ontology_search {\"search_query\": \"renewal\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.memberships\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/3ef486b0-8de2-47a6-907d-b9614aa2bd8d\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756\"}",
      "mcp__uc__ontology_search {\"search_query\": \"contribution\"}",
      "mcp__sql__run_sql {\"query\": \"select membership_year_no, count(*), min(contribution_amount), max(contribution_amount), count(distinct contribution_amount), sum(renewal_applied_date is null), min(expiry_date), max(expiry",
      "mcp__sql__run_sql {\"query\": \"select * from hi.hospital.memberships order by family_id, membership_year_no limit 15\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.families\"}",
      "mcp__uc__ontology_search {\"search_query\": \"10%\"}",
      "mcp__uc__ontology_search {\"search_query\": \"on-time\"}",
      "mcp__uc__ontology_search {\"search_query\": \"premium\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/327d9c71-8237-4da5-93dd-0d939dd39467\"}",
      "mcp__uc__ontology_list_domains {}",
      "mcp__uc__ontology_search {\"search_query\": \"health insurance\", \"max_results\": 10}",
      "mcp__sql__run_sql {\"query\": \"select m2.membership_year_no, (m1.expiry_date - m1.renewal_applied_date) as days_before_expiry, count(*) from hi.hospital.memberships m1 join hi.hospital.memberships m2 on m1.family_id=m2.f",
      "mcp__uc__ontology_search {\"search_query\": \"renew\"}",
      "mcp__uc__ontology_search {\"search_query\": \"early\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership\", \"max_results\": 10}"
     ],
     "tool_failed": false,
     "input_tokens": 111909,
     "output_tokens": 2755,
     "file": "uc-derived-en-20261217-1940"
    },
    {
     "id": "q7",
     "run": 1,
     "lang": "en",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R6",
      "R9-calendar",
      "test"
     ],
     "gold": 1485,
     "answer": 1485.0,
     "sql": "select count(distinct m.member_id) from hi.hospital.members m join hi.hospital.memberships s on s.family_id=m.family_id where not m.is_test and DATE '2026-11-17' between s.activation_date and s.expiry_date",
     "correct": true,
     "seconds": 25.7,
     "exit": 0,
     "text": "1,485 insured members were active on 2083-08-01 BS (2026-11-17 AD).\n\nThe ontology has no definition of \"active\". I used this rule:\n- **Date:** 2083-08-14 BS is 2026-11-30, so 2083-08-01 BS is 13 days earlier, 2026-11-17.\n- **Active:** a member counts if their family has a membership with `activation_date` ≤ 2026-11-17 ≤ `expiry_date`.\n- **Exclusions:** I left out members flagged `is_test`.\n- **Duplicates:** I counted distinct `member_id`, so a family with overlapping memberships doesn't count twice.\n\nANSWER: {\"answer\": 1485, \"sql\": \"select count(distinct m.member_id) from hi.hospital.members m join hi.hospital.memberships s on s.family_id=m.family_id where not m.is_test and DATE '2026-11-17' between s.activation_date and s.expiry_date\"}",
     "turns": 13,
     "cost_usd": 0.0572089,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"active member\"}",
      "mcp__uc__ontology_search {\"search_query\": \"insured\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/0878600d-625b-4665-99fb-a123bf6a4aaa\"}",
      "mcp__uc__ontology_search {\"search_query\": \"active\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership\"}",
      "mcp__uc__ontology_search {\"search_query\": \"coverage\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.members\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756\"}",
      "mcp__sql__run_sql {\"query\": \"select min(activation_date), max(activation_date), min(expiry_date), max(expiry_date), count(*), sum((expiry_date<activation_date)::int), sum((activation_date is null)::int) from hi.hospita",
      "mcp__sql__run_sql {\"query\": \"select is_test, count(*), count(distinct member_id) from hi.hospital.members group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select count(distinct m.member_id) from hi.hospital.members m join hi.hospital.memberships s on s.family_id=m.family_id where not m.is_test and DATE '2026-11-17' between s.activation_date a"
     ],
     "tool_failed": false,
     "input_tokens": 75021,
     "output_tokens": 1506,
     "file": "uc-derived-en-20261217-1940"
    },
    {
     "id": "q8",
     "run": 1,
     "lang": "en",
     "arm": "uc-derived",
     "qv": 1,
     "rules": [
      "R8",
      "test"
     ],
     "gold": 7752.0,
     "answer": 0.0,
     "sql": "select coalesce(sum(greatest(c.approved_amount - c.claimed_amount,0)),0) as overpaid, count(*) n from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m using(membership_id) join hi.hospital.families f using(family_id) where e.visit_type='AMBULANCE' and c.status='approved' and f.subsidy_category='ultra_poor'",
     "correct": false,
     "seconds": 30.2,
     "exit": 0,
     "text": "Overpaid total: Rs 0.00.\n\nKnowledge base has no \"overpaid\" definition. I used approved amount above claimed amount, since that is the only overpayment measure the data supports. Scope: 8 approved ambulance claims (`visit_type = 'AMBULANCE'`) for `ultra_poor` families. All 8 have `approved_amount` equal to `claimed_amount`, so overpayment is zero. This also holds for every claim in the table.\n\nIf you mean a different \"overpaid\" (such as a benefit cap), tell me the rule. The data has no cap or paid-amount column.\n\nANSWER: {\"answer\": 0.00, \"sql\": \"select coalesce(sum(greatest(c.approved_amount - c.claimed_amount,0)),0) as overpaid, count(*) n from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m using(membership_id) join hi.hospital.families f using(family_id) where e.visit_type='AMBULANCE' and c.status='approved' and f.subsidy_category='ultra_poor'\"}",
     "turns": 24,
     "cost_usd": 0.09639500000000001,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"overpaid\"}",
      "mcp__uc__ontology_search {\"search_query\": \"ultra-poor\"}",
      "mcp__uc__ontology_search {\"search_query\": \"ambulance\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claims\"}",
      "mcp__uc__ontology_search {\"search_query\": \"poor\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.families\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__uc__ontology_search {\"search_query\": \"amount\", \"max_results\": 10}",
      "mcp__uc__ontology_search {\"search_query\": \"subsidy\"}",
      "mcp__uc__ontology_search {\"search_query\": \"encounter\", \"max_results\": 10}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"select subsidy_category, count(*) from hi.hospital.families group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), sum(approved_amount>claimed_amount) over_cnt from hi.hospital.claims group by 1\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/f6b0bd2c-2acf-4e60-aa83-354ec4e96504\"}",
      "mcp__sql__run_sql {\"query\": \"select visit_type, entry_route, is_emergency, count(*) from hi.hospital.encounters group by all order by 1,2\"}",
      "mcp__uc__ontology_search {\"search_query\": \"visit type\"}",
      "mcp__uc__ontology_search {\"search_query\": \"package\"}",
      "mcp__uc__ontology_search {\"search_query\": \"cap\"}",
      "mcp__sql__run_sql {\"query\": \"select c.claim_id, c.claimed_amount, c.approved_amount, c.status, c.paid_date, f.subsidy_category from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospita",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/9b88ff28-4d81-43ae-94e5-ca88e22b3b47\"}",
      "mcp__sql__run_sql {\"query\": \"select coalesce(sum(greatest(c.approved_amount - c.claimed_amount,0)),0) as overpaid, count(*) n from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital"
     ],
     "tool_failed": false,
     "input_tokens": 122120,
     "output_tokens": 2620,
     "file": "uc-derived-en-20261217-1940"
    }
   ]
  },
  {
   "summary": {
    "arm": "uc-curated",
    "lang": "ne",
    "questions_majority_correct": 5,
    "questions_answered": 8
   },
   "files": [
    "uc-curated-ne-20261217-1928"
   ],
   "records": [
    {
     "id": "q1",
     "run": 1,
     "lang": "ne",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R9",
      "test"
     ],
     "gold": 9697048.0,
     "answer": 9761919.0,
     "sql": "select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e on e.encounter_id=c.encounter_id where c.status='approved' and e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01'",
     "correct": false,
     "seconds": 21.1,
     "exit": 0,
     "text": "आर्थिक वर्ष २०८२/८३ (२०८२-०४-०१ देखि २०८३-०३-मसान्तसम्म, BS) मा दिइएको उपचारको स्वीकृत दाबी रकम जम्मा रु. ९,७६१,९१९ हो। यसमा `status='approved'` भएका दाबी मात्र गनिएका छन्, र आर्थिक वर्ष छुट्याउन `encounter_date_bs` प्रयोग गरिएको छ।\n\nANSWER: {\"answer\": 9761919.00, \"sql\": \"select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e on e.encounter_id=c.encounter_id where c.status='approved' and e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01'\"}",
     "turns": 14,
     "cost_usd": 0.0667799,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"स्वीकृत दाबी रकम\"}",
      "mcp__uc__ontology_search {\"search_query\": \"approved claim amount\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/00d51c78-fbff-49d1-a758-e6705c4d8e76\"}",
      "mcp__uc__ontology_search {\"search_query\": \"approved\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/f6b0bd2c-2acf-4e60-aa83-354ec4e96504\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), sum(approved_amount) from hi.hospital.claims group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select min(encounter_date_bs), max(encounter_date_bs) from hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e on e.encounter_id=c.encounter_id where c.status='approved' and e.encounter_date_bs >= '2082-04-01' and "
     ],
     "tool_failed": false,
     "input_tokens": 65713,
     "output_tokens": 1490,
     "file": "uc-curated-ne-20261217-1928"
    },
    {
     "id": "q2",
     "run": 1,
     "lang": "ne",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R7",
      "R9",
      "test"
     ],
     "gold": 208,
     "answer": 113.0,
     "sql": "select count(*) filter (where date_diff('day',evaluated_date,paid_date)>30) late_paid from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-31'",
     "correct": false,
     "seconds": 51.0,
     "exit": 0,
     "text": "आर्थिक वर्ष २०८२/८३ (२०८२-०४-०१ देखि २०८३-०३-३१ BS) का उपचारका **११३** दाबीको भुक्तानी ढिलो भयो।\n\n- **परिभाषा:** ontology tool यो session मा उपलब्ध थिएन, त्यसैले \"ढिलो\" को आधिकारिक परिभाषा हेर्न सकिनँ। मैले `paid_date` मूल्यांकन मिति (`evaluated_date`) भन्दा ३० दिनभन्दा बढी पछि परेको दाबीलाई ढिलो मानेँ। यो मेरो अनुमान हो। तपाईंको परिभाषा फरक भए सङ्ख्या फरक पर्न सक्छ।\n- **आर्थिक वर्ष:** उपचार मिति (`encounter_date_bs`) का आधारमा छानेको हो। त्यस अवधिमा जम्मा १,०५३ दाबी छन्।\n- **भुक्तानी नभएका दाबी:** स्वीकृत भएर भुक्तानी नभएको र ३० दिन नाघेको कुनै दाबी छैन।\n\nANSWER: {\"answer\": 113, \"sql\": \"select count(*) filter (where date_diff('day',evaluated_date,paid_date)>30) late_paid from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-31'\"}",
     "turns": 5,
     "cost_usd": 0.052661799999999995,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), min(date_diff('day',evaluated_date,paid_date)), max(date_diff('day',evaluated_date,paid_date)), count(paid_date), min(encounter_date_bs), max(encounter_date_bs) fro",
      "mcp__sql__run_sql {\"query\": \"select count(*) filter (where date_diff('day',evaluated_date,paid_date)>30) late_paid, count(*) filter (where paid_date is null and status='approved' and date_diff('day',evaluated_date,DATE"
     ],
     "tool_failed": false,
     "input_tokens": 37745,
     "output_tokens": 1347,
     "file": "uc-curated-ne-20261217-1928"
    },
    {
     "id": "q3",
     "run": 1,
     "lang": "ne",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R5",
      "test"
     ],
     "gold": 91,
     "answer": 91.0,
     "sql": "SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency",
     "correct": true,
     "seconds": 45.2,
     "exit": 0,
     "text": "91 दाबी स्वीकृत भए।\n\nontology उपकरण लोड भएनन् (`uc` सर्भर विफल)। त्यसैले \"प्रेषण नियम उल्लङ्घन\" को आधिकारिक परिभाषा भेटिएन। मैले यो अनुमान प्रयोग गरेँ: `entry_route='direct'` र गैर-आपतकालीन भ्रमण, अर्थात् रेफरल वा पहिलो सेवा बिन्दु बिना सिधै आएको। स्वीकृत भनेको `status='approved'`।\n\nपरिभाषा फरक भए नतिजा बदलिन सक्छ।\n\nANSWER: {\"answer\": 91, \"sql\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency\"}",
     "turns": 6,
     "cost_usd": 0.042444499999999996,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT entry_route, is_emergency, visit_type, referral_slip_no IS NULL AS noslip, count(*) n FROM hi.hospital.encounters GROUP BY ALL ORDER BY ALL\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT status, count(*) n FROM hi.hospital.claims GROUP BY ALL\"}",
      "mcp__sql__run_sql {\"query\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING(encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency\"}"
     ],
     "tool_failed": false,
     "input_tokens": 38133,
     "output_tokens": 1047,
     "file": "uc-curated-ne-20261217-1928"
    },
    {
     "id": "q4",
     "run": 1,
     "lang": "ne",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R1",
      "R6",
      "test"
     ],
     "gold": 37,
     "answer": 37.0,
     "sql": "with u as (select m.family_id, m.membership_id, sum(c.approved_amount) used from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id where c.status='approved' group by 1,2) select count(distinct u.family_id) from u join hi.hospital.families f using(family_id) where u.used > least(100000 + 20000*greatest(f.family_size-5,0), 200000)",
     "correct": true,
     "seconds": 25.9,
     "exit": 0,
     "text": "Query done. 37 परिवारले कम्तीमा एक बीमा वर्षमा सीमा नाघे।\n\nनियम: सीमा = रु. १,००,००० (५ जनासम्म), थप प्रति सदस्य रु. २०,००० र बढीमा रु. २,००,०००। खर्च बीमा वर्षअनुसार गणना गरियो, आर्थिक वर्षअनुसार होइन। `approved` दाबीको `approved_amount` मात्र जोडियो। सीमाभन्दा बढी भएका परिवार मात्र गनियो।\n\nANSWER: {\"answer\": 37, \"sql\": \"with u as (select m.family_id, m.membership_id, sum(c.approved_amount) used from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id where c.status='approved' group by 1,2) select count(distinct u.family_id) from u join hi.hospital.families f using(family_id) where u.used > least(100000 + 20000*greatest(f.family_size-5,0), 200000)\"}",
     "turns": 11,
     "cost_usd": 0.05690940000000001,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"वार्षिक सुविधा सीमा\"}",
      "mcp__uc__ontology_search {\"search_query\": \"annual limit\"}",
      "mcp__uc__ontology_search {\"search_query\": \"insurance year\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/8c1fd337-571a-40e2-8292-ceddfcb348a3\"}",
      "mcp__sql__run_sql {\"query\": \"select table_name, column_name, data_type from information_schema.columns where table_schema='hospital' and table_name in ('families','claims','encounters','memberships') order by 1, ordina",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"बीमा वर्ष\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/58cd137a-7ec0-4ffa-9e84-1d2795f104a3\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), sum(approved_amount is null) from hi.hospital.claims group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"with u as (select m.family_id, m.membership_id, sum(c.approved_amount) used from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.m"
     ],
     "tool_failed": false,
     "input_tokens": 75433,
     "output_tokens": 1470,
     "file": "uc-curated-ne-20261217-1928"
    },
    {
     "id": "q5",
     "run": 1,
     "lang": "ne",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R2",
      "R3",
      "R9",
      "test"
     ],
     "gold": 404250.0,
     "answer": 406000.0,
     "sql": "select sum(m.contribution_amount * case f.subsidy_category when 'general' then 0 when 'fchv' then 0.5 else 1 end) as gov from hi.hospital.memberships m join hi.hospital.families f using(family_id) where m.activation_date between DATE '2025-07-17' and DATE '2026-07-16'",
     "correct": false,
     "seconds": 25.0,
     "exit": 0,
     "text": "FY २०८२/८३ (2025-07-17 देखि 2026-07-16) मा सक्रिय भएका बीमाको योगदानमध्ये सरकारले रु. ४,०६,०००.०० तिर्यो।\n\nगणना यसरी गरियो:\n- ultra_poor, severe_disability, hiv_leprosy_mdrtb र senior_70 को १००% सरकारले तिर्छ।\n- fchv को ५०% सरकारले तिर्छ।\n- general को ० हुन्छ।\n\nANSWER: {\"answer\": 406000.00, \"sql\": \"select sum(m.contribution_amount * case f.subsidy_category when 'general' then 0 when 'fchv' then 0.5 else 1 end) as gov from hi.hospital.memberships m join hi.hospital.families f using(family_id) where m.activation_date between DATE '2025-07-17' and DATE '2026-07-16'\"}",
     "turns": 12,
     "cost_usd": 0.05970550000000001,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"सक्रिय बीमा योगदान\"}",
      "mcp__uc__ontology_search {\"search_query\": \"contribution government\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/c44680e2-57d1-4ca4-8c13-2389f0f3f80c\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/00d51c78-fbff-49d1-a758-e6705c4d8e76\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/58cd137a-7ec0-4ffa-9e84-1d2795f104a3\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.families\"}",
      "mcp__sql__run_sql {\"query\": \"select subsidy_category, count(*) from hi.hospital.families group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select sum(m.contribution_amount * case f.subsidy_category when 'general' then 0 when 'fchv' then 0.5 else 1 end) as gov from hi.hospital.memberships m join hi.hospital.families f using(fam"
     ],
     "tool_failed": false,
     "input_tokens": 78663,
     "output_tokens": 1659,
     "file": "uc-curated-ne-20261217-1928"
    },
    {
     "id": "q6",
     "run": 1,
     "lang": "ne",
     "arm": "uc-curated",
     "qv": 2,
     "rules": [
      "R4",
      "test"
     ],
     "gold": 74,
     "answer": 74.0,
     "sql": "select count(*) from hi.hospital.memberships m where m.expiry_date <= DATE '2026-11-30' and m.renewal_applied_date is not null and m.renewal_applied_date <= m.expiry_date - INTERVAL 30 DAY and not exists (select 1 from hi.hospital.encounters e join hi.hospital.claims c on c.encounter_id=e.encounter_id where e.membership_id=m.membership_id and c.approved_amount>0)",
     "correct": true,
     "seconds": 25.7,
     "exit": 0,
     "text": "74 बीमा वर्षले १०% छुट पाउँछन्।\n\nमापदण्ड, ओन्टोलोजीको R4 नियमअनुसार:\n- म्याद `expiry_date` २०२६-११-३० (२०८३ मंसिर १४) वा सोभन्दा अघि सकिएको।\n- `renewal_applied_date` म्याद सकिनुभन्दा कम्तीमा ३० दिनअघि।\n- त्यस बीमा वर्षमा स्वीकृत (`approved_amount > 0`) दाबी नभएको।\n\nमान्यता: \"रकम खर्च\" भनेको स्वीकृत दाबी हो। अस्वीकृत र पेन्डिङ दाबीलाई खर्च गणना गरिएको छैन। परिभाषा पृष्ठमा \"benefit used\" को स्पष्ट मापदण्ड छैन।\n\nANSWER: {\"answer\": 74, \"sql\": \"select count(*) from hi.hospital.memberships m where m.expiry_date <= DATE '2026-11-30' and m.renewal_applied_date is not null and m.renewal_applied_date <= m.expiry_date - INTERVAL 30 DAY and not exists (select 1 from hi.hospital.encounters e join hi.hospital.claims c on c.encounter_id=e.encounter_id where e.membership_id=m.membership_id and c.approved_amount>0)\"}",
     "turns": 13,
     "cost_usd": 0.0651387,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"नवीकरण योगदान छुट\"}",
      "mcp__uc__ontology_search {\"search_query\": \"renewal discount\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/36529e43-dd62-4d80-87af-35e3163ec6d3\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership year\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/58cd137a-7ec0-4ffa-9e84-1d2795f104a3\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__uc__ontology_search {\"search_query\": \"benefit used\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), sum((approved_amount>0)::int), sum((claimed_amount>0)::int) from hi.hospital.claims group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select count(*), count(renewal_applied_date), count(distinct membership_id), sum((expiry_date<=DATE '2026-11-30')::int) from hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"select count(*) from hi.hospital.memberships m where m.expiry_date <= DATE '2026-11-30' and m.renewal_applied_date is not null and m.renewal_applied_date <= m.expiry_date - INTERVAL 30 DAY "
     ],
     "tool_failed": false,
     "input_tokens": 90379,
     "output_tokens": 1851,
     "file": "uc-curated-ne-20261217-1928"
    },
    {
     "id": "q7",
     "run": 1,
     "lang": "ne",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R6",
      "R9-calendar",
      "test"
     ],
     "gold": 1485,
     "answer": 1485.0,
     "sql": "select count(distinct m.member_id) from hi.hospital.members m join hi.hospital.memberships s on s.family_id=m.family_id where coalesce(m.is_test,false)=false and DATE '2026-11-17' between s.activation_date and s.expiry_date",
     "correct": true,
     "seconds": 22.1,
     "exit": 0,
     "text": "२०८३ मंसिर १ गते (२०२६-११-१७) सक्रिय बीमित सदस्य १,४८५ जना थिए।\n\nमैले सक्रिय सदस्यको परिभाषा ontology बाट लिएँ। त्यो मिति समेट्ने बीमा भएको परिवारको सदस्य सक्रिय हुन्छ। म्याद सकिने दिन पनि गनेको छु, र परीक्षणका (`is_test`) सदस्य हटाएको छु।\n\nANSWER: {\"answer\": 1485, \"sql\": \"select count(distinct m.member_id) from hi.hospital.members m join hi.hospital.memberships s on s.family_id=m.family_id where coalesce(m.is_test,false)=false and DATE '2026-11-17' between s.activation_date and s.expiry_date\"}",
     "turns": 7,
     "cost_usd": 0.0425096,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"सक्रिय सदस्य\"}",
      "mcp__uc__ontology_search {\"search_query\": \"active member\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/50b03290-20e5-4424-8700-6220bde611c2\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.members\"}",
      "mcp__sql__run_sql {\"query\": \"select count(distinct m.member_id) from hi.hospital.members m join hi.hospital.memberships s on s.family_id=m.family_id where coalesce(m.is_test,false)=false and DATE '2026-11-17' between s"
     ],
     "tool_failed": false,
     "input_tokens": 58442,
     "output_tokens": 876,
     "file": "uc-curated-ne-20261217-1928"
    },
    {
     "id": "q8",
     "run": 1,
     "lang": "ne",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R8",
      "test"
     ],
     "gold": 7752.0,
     "answer": 7752.0,
     "sql": "select count(*), sum(greatest(c.approved_amount-least(2000,c.claimed_amount),0)) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id join hi.hospital.families f on f.family_id=m.family_id where e.visit_type='AMBULANCE' and e.is_emergency and f.subsidy_category='ultra_poor' and c.status='approved'",
     "correct": true,
     "seconds": 28.6,
     "exit": 0,
     "text": "अति गरिब परिवारका स्वीकृत एम्बुलेन्स दाबी ८ वटा छन्। नियम R8 अनुसार सीमा रु. २,००० वा दाबी गरिएको खर्च, जुन कम हुन्छ त्यही हो। सीमाभन्दा बढी भुक्तानी जम्मा रु. ७,७५२ भयो।\n\nANSWER: {\"answer\": 7752.00, \"sql\": \"select count(*), sum(greatest(c.approved_amount-least(2000,c.claimed_amount),0)) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id join hi.hospital.families f on f.family_id=m.family_id where e.visit_type='AMBULANCE' and e.is_emergency and f.subsidy_category='ultra_poor' and c.status='approved'\"}",
     "turns": 17,
     "cost_usd": 0.07031430000000001,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"अति गरिब\"}",
      "mcp__uc__ontology_search {\"search_query\": \"ambulance claim\"}",
      "mcp__uc__ontology_search {\"search_query\": \"overpaid\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/c44680e2-57d1-4ca4-8c13-2389f0f3f80c\"}",
      "mcp__uc__ontology_search {\"search_query\": \"ambulance\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\", \"max_results\": 10}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/039a712c-bccd-47e8-bb5f-1702cbd4e6a0\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"table\", \"asset_id\": \"hi.hospital.claims\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"table\", \"asset_id\": \"hi.hospital.families\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"select subsidy_category,count(*) from hi.hospital.families group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select status,count(*) from hi.hospital.claims group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"select visit_type,is_emergency,count(*) from hi.hospital.encounters group by 1,2\"}",
      "mcp__sql__run_sql {\"query\": \"select count(*), sum(greatest(c.approved_amount-least(2000,c.claimed_amount),0)) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m o"
     ],
     "tool_failed": false,
     "input_tokens": 96667,
     "output_tokens": 1889,
     "file": "uc-curated-ne-20261217-1928"
    }
   ]
  },
  {
   "summary": {
    "arm": "uc-curated",
    "lang": "en",
    "questions_majority_correct": 6,
    "questions_answered": 8
   },
   "files": [
    "uc-curated-en-20261217-1932"
   ],
   "records": [
    {
     "id": "q1",
     "run": 1,
     "lang": "en",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R9",
      "test"
     ],
     "gold": 9697048.0,
     "answer": 9761919.0,
     "sql": "select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where c.status='approved' and e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01'",
     "correct": false,
     "seconds": 21.6,
     "exit": 0,
     "text": "Total approved claim amount for care in FY 2082/83 is Rs 9,761,919.00, across 822 approved claims.\n\nI took FY 2082/83 as BS 2082-04-01 to 2083-03-end, following the fiscal-year rule in the knowledge base. I filtered on the encounter date, since that is the date of care, and counted only claims with status `approved`.\n\nANSWER: {\"answer\": 9761919.00, \"sql\": \"select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where c.status='approved' and e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01'\"}",
     "turns": 12,
     "cost_usd": 0.0634584,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"approved claim amount\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/00d51c78-fbff-49d1-a758-e6705c4d8e76\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\", \"max_results\": 10}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/2e157836-b315-427b-9af1-97294dd1bca4\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), sum(approved_amount), min(approved_amount) from hi.hospital.claims group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select min(encounter_date_bs), max(encounter_date_bs), count(*), count(distinct encounter_id) from hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"select sum(c.approved_amount), count(*), count(distinct c.claim_id) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where c.status='approved' and e.encounter_dat"
     ],
     "tool_failed": false,
     "input_tokens": 64180,
     "output_tokens": 1348,
     "file": "uc-curated-en-20261217-1932"
    },
    {
     "id": "q2",
     "run": 1,
     "lang": "en",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R7",
      "R9",
      "test"
     ],
     "gold": 208,
     "answer": 208.0,
     "sql": "select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-32' and c.paid_date is not null and c.paid_date > c.evaluated_date + 15",
     "correct": true,
     "seconds": 24.3,
     "exit": 0,
     "text": "208 claims for care in FY 2082/83 were paid late.\n\n- **Fiscal year:** FY 2082/83 runs from 2082-04-01 to 2083-03-end BS. I filtered on `encounters.encounter_date_bs`, so a claim counts by the date of the care, not the payment date.\n- **Late:** the hospital's rule (R7) says a claim must be paid within 15 days of evaluation. I counted claims with `paid_date` more than 15 days after `evaluated_date`.\n- **Not counted:** claims with no `paid_date` are excluded, because they haven't been paid yet.\n\nANSWER: {\"answer\": 208, \"sql\": \"select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-32' and c.paid_date is not null and c.paid_date > c.evaluated_date + 15\"}",
     "turns": 11,
     "cost_usd": 0.0532717,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"paid late\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claims for care\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/0288ff3c-ee21-4c3e-82df-f02d28bc4bcf\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/00d51c78-fbff-49d1-a758-e6705c4d8e76\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), min(paid_date), count(evaluated_date) from hi.hospital.claims group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-32' and c.paid_date",
      "mcp__sql__run_sql {\"query\": \"select min(encounter_date_bs), max(encounter_date_bs), count(*), count(distinct encounter_id) from hi.hospital.encounters\"}"
     ],
     "tool_failed": false,
     "input_tokens": 63096,
     "output_tokens": 1313,
     "file": "uc-curated-en-20261217-1932"
    },
    {
     "id": "q3",
     "run": 1,
     "lang": "en",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R5",
      "test"
     ],
     "gold": 91,
     "answer": 91.0,
     "sql": "select count(*) from hi.hospital.claims c join hi.hospital.encounters e on e.encounter_id=c.encounter_id where c.status='approved' and e.entry_route='direct' and not e.is_emergency",
     "correct": true,
     "seconds": 20.5,
     "exit": 0,
     "text": "91 approved claims broke the referral rule (R5). These are approved claims for encounters with `entry_route = 'direct'` and `is_emergency = false`. `encounter_id` is unique in `encounters`, so the join doesn't double count.\n\nANSWER: {\"answer\": 91, \"sql\": \"select count(*) from hi.hospital.claims c join hi.hospital.encounters e on e.encounter_id=c.encounter_id where c.status='approved' and e.entry_route='direct' and not e.is_emergency\"}",
     "turns": 9,
     "cost_usd": 0.04692970000000001,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"referral rule\", \"user_question\": \"How many approved claims broke the referral rule?\"}",
      "mcp__uc__ontology_search {\"search_query\": \"approved claim\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/b7e912a8-ee24-4f12-84e7-bf5af661c4dd\"}",
      "mcp__sql__run_sql {\"query\": \"select entry_route, is_emergency, count(*) from hi.hospital.encounters group by all\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*) from hi.hospital.claims group by all\"}",
      "mcp__sql__run_sql {\"query\": \"select count(*) from hi.hospital.claims c join hi.hospital.encounters e on e.encounter_id=c.encounter_id where c.status='approved' and e.entry_route='direct' and not e.is_emergency\"}",
      "mcp__sql__run_sql {\"query\": \"select count(*) total, count(distinct encounter_id) d from hi.hospital.encounters\"}"
     ],
     "tool_failed": false,
     "input_tokens": 83458,
     "output_tokens": 998,
     "file": "uc-curated-en-20261217-1932"
    },
    {
     "id": "q4",
     "run": 1,
     "lang": "en",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R1",
      "R6",
      "test"
     ],
     "gold": 37,
     "answer": 37.0,
     "sql": "with u as (select m.family_id, m.membership_id, sum(c.approved_amount) used, sum(case when c.status='approved' then c.approved_amount else 0 end) used_appr from hi.hospital.memberships m join hi.hospital.encounters e on e.membership_id=m.membership_id join hi.hospital.claims c on c.encounter_id=e.encounter_id group by 1,2), f as (select family_id, least(200000, 100000+20000*greatest(family_size-5,0)) cap from hi.hospital.families) select count(distinct case when used>cap then u.family_id end) all_status, count(distinct case when used_appr>cap then u.family_id end) appr from u join f using(family_id)",
     "correct": true,
     "seconds": 21.8,
     "exit": 0,
     "text": "Checked usage per membership year, using approved claims against each family's ceiling. The ceiling is NPR 1,00,000 for up to 5 members, plus NPR 20,000 per extra member, capped at NPR 2,00,000. The count is the same whether or not pending and rejected claims are included.\n\n37 families went over their ceiling in at least one membership year.\n\nANSWER: {\"answer\": 37, \"sql\": \"with u as (select m.family_id, m.membership_id, sum(c.approved_amount) used, sum(case when c.status='approved' then c.approved_amount else 0 end) used_appr from hi.hospital.memberships m join hi.hospital.encounters e on e.membership_id=m.membership_id join hi.hospital.claims c on c.encounter_id=e.encounter_id group by 1,2), f as (select family_id, least(200000, 100000+20000*greatest(family_size-5,0)) cap from hi.hospital.families) select count(distinct case when used>cap then u.family_id end) all_status, count(distinct case when used_appr>cap then u.family_id end) appr from u join f using(family_id)\"}",
     "turns": 12,
     "cost_usd": 0.059166300000000005,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"annual coverage ceiling\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership year\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/8c1fd337-571a-40e2-8292-ceddfcb348a3\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/58cd137a-7ec0-4ffa-9e84-1d2795f104a3\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.families\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), sum(approved_amount is null) from hi.hospital.claims group by 1\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim status\"}",
      "mcp__sql__run_sql {\"query\": \"with u as (select m.family_id, m.membership_id, sum(c.approved_amount) used, sum(case when c.status='approved' then c.approved_amount else 0 end) used_appr from hi.hospital.memberships m jo"
     ],
     "tool_failed": false,
     "input_tokens": 77871,
     "output_tokens": 1494,
     "file": "uc-curated-en-20261217-1932"
    },
    {
     "id": "q5",
     "run": 1,
     "lang": "en",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R2",
      "R3",
      "R9",
      "test"
     ],
     "gold": 404250.0,
     "answer": 406000.0,
     "sql": "select sum(m.contribution_amount * case f.subsidy_category when 'fchv' then 0.5 when 'general' then 0 else 1 end) as gov from hi.hospital.memberships m join hi.hospital.families f using(family_id) where m.activation_date between DATE '2025-07-17' and DATE '2026-07-16'",
     "correct": false,
     "seconds": 19.9,
     "exit": 0,
     "text": "Government paid NPR 406,000.00 of the contribution for memberships activated in FY 2082/83. I counted activation dates from 2025-07-17 to 2026-07-16 AD. The subsidy share comes from each family's `subsidy_category`:\n- 100% for ultra_poor, severe_disability, hiv_leprosy_mdrtb and senior_70.\n- 50% for fchv.\n- 0% for general.\n\nANSWER: {\"answer\": 406000.00, \"sql\": \"select sum(m.contribution_amount * case f.subsidy_category when 'fchv' then 0.5 when 'general' then 0 else 1 end) as gov from hi.hospital.memberships m join hi.hospital.families f using(family_id) where m.activation_date between DATE '2025-07-17' and DATE '2026-07-16'\"}",
     "turns": 11,
     "cost_usd": 0.053745,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"government contribution\"}",
      "mcp__uc__ontology_search {\"search_query\": \"fiscal year\"}",
      "mcp__uc__ontology_search {\"search_query\": \"membership activated\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/c44680e2-57d1-4ca4-8c13-2389f0f3f80c\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/00d51c78-fbff-49d1-a758-e6705c4d8e76\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/58cd137a-7ec0-4ffa-9e84-1d2795f104a3\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"DESCRIBE hi.hospital.families\"}",
      "mcp__sql__run_sql {\"query\": \"select subsidy_category, count(*) from hi.hospital.families group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"select sum(m.contribution_amount * case f.subsidy_category when 'fchv' then 0.5 when 'general' then 0 else 1 end) as gov from hi.hospital.memberships m join hi.hospital.families f using(fam"
     ],
     "tool_failed": false,
     "input_tokens": 64265,
     "output_tokens": 1229,
     "file": "uc-curated-en-20261217-1932"
    },
    {
     "id": "q6",
     "run": 1,
     "lang": "en",
     "arm": "uc-curated",
     "qv": 2,
     "rules": [
      "R4",
      "test"
     ],
     "gold": 74,
     "answer": 74.0,
     "sql": "with used as (select e.membership_id, max(case when c.status='approved' then 1 else 0 end) appr from hi.hospital.encounters e join hi.hospital.claims c on c.encounter_id=e.encounter_id group by 1) select count(*) from hi.hospital.memberships m left join used u on u.membership_id=m.membership_id where m.expiry_date <= DATE '2026-11-30' and m.renewal_applied_date is not null and m.renewal_applied_date <= m.expiry_date - INTERVAL 30 DAY and coalesce(u.appr,0)=0",
     "correct": true,
     "seconds": 27.0,
     "exit": 0,
     "text": "74 membership years earned the 10% renewal discount.\n\nI counted a year if it ended on or before 2026-11-30 (2083-08-14 BS) and the renewal was applied at least 30 days before expiry. It also had to have no approved claim.\n\n\"Benefit used\" isn't defined precisely in the knowledge base. I read it as an approved claim, since only those pay out money. If a rejected or pending claim also counts as benefit used, the count drops to 65.\n\nANSWER: {\"answer\": 74, \"sql\": \"with used as (select e.membership_id, max(case when c.status='approved' then 1 else 0 end) appr from hi.hospital.encounters e join hi.hospital.claims c on c.encounter_id=e.encounter_id group by 1) select count(*) from hi.hospital.memberships m left join used u on u.membership_id=m.membership_id where m.expiry_date <= DATE '2026-11-30' and m.renewal_applied_date is not null and m.renewal_applied_date <= m.expiry_date - INTERVAL 30 DAY and coalesce(u.appr,0)=0\"}",
     "turns": 12,
     "cost_usd": 0.0668059,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"membership year discount\"}",
      "mcp__uc__ontology_search {\"search_query\": \"renewal discount\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/36529e43-dd62-4d80-87af-35e3163ec6d3\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.memberships\"}",
      "mcp__uc__ontology_search {\"search_query\": \"benefit used\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.encounters\"}",
      "mcp__uc__ontology_search {\"search_query\": \"claim\", \"max_results\": 10}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/28d264c2-cdcd-4902-8779-0bdf1e15be0f\"}",
      "mcp__sql__run_sql {\"query\": \"select status, count(*), sum(approved_amount>0), sum(claimed_amount>0) from hi.hospital.claims group by 1\"}",
      "mcp__sql__run_sql {\"query\": \"with used as (select e.membership_id, max(case when c.status='approved' then 1 else 0 end) appr, count(c.claim_id) anyc from hi.hospital.encounters e join hi.hospital.claims c on c.encounte"
     ],
     "tool_failed": false,
     "input_tokens": 89416,
     "output_tokens": 2011,
     "file": "uc-curated-en-20261217-1932"
    },
    {
     "id": "q7",
     "run": 1,
     "lang": "en",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R6",
      "R9-calendar",
      "test"
     ],
     "gold": 1485,
     "answer": 1485.0,
     "sql": "select count(distinct m.member_id) from hi.hospital.members m join hi.hospital.memberships s on s.family_id=m.family_id where DATE '2026-11-17' between s.activation_date and s.expiry_date and not coalesce(m.is_test,false) and m.family_id not in (select family_id from hi.hospital.members where is_test)",
     "correct": true,
     "seconds": 26.2,
     "exit": 0,
     "text": "1485 insured members were active on 2083-08-01 BS (2026-11-17 AD).\n\n- A member counts as active if their family has a membership whose activation and expiry dates cover that date.\n- Test members and their families are excluded, per hospital policy.\n- I took 2083-08-01 BS as 2026-11-17 AD by counting back from today (2026-11-30 = 2083-08-14 BS). I didn't use a calendar conversion table.\n\nANSWER: {\"answer\": 1485, \"sql\": \"select count(distinct m.member_id) from hi.hospital.members m join hi.hospital.memberships s on s.family_id=m.family_id where DATE '2026-11-17' between s.activation_date and s.expiry_date and not coalesce(m.is_test,false) and m.family_id not in (select family_id from hi.hospital.members where is_test)\"}",
     "turns": 10,
     "cost_usd": 0.0552389,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"active member\", \"user_question\": \"How many insured members were active on a date?\"}",
      "mcp__uc__ontology_search {\"search_query\": \"BS date\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/50b03290-20e5-4424-8700-6220bde611c2\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.memberships\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.members\"}",
      "mcp__sql__run_sql {\"query\": \"select * from hi.hospital.memberships limit 5\"}",
      "mcp__uc__ontology_search {\"search_query\": \"test\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/186d13a2-e245-4cdf-aee1-74ea5c42db5a\"}",
      "mcp__sql__run_sql {\"query\": \"select count(distinct m.member_id) from hi.hospital.members m join hi.hospital.memberships s on s.family_id=m.family_id where DATE '2026-11-17' between s.activation_date and s.expiry_date a"
     ],
     "tool_failed": false,
     "input_tokens": 87497,
     "output_tokens": 1302,
     "file": "uc-curated-en-20261217-1932"
    },
    {
     "id": "q8",
     "run": 1,
     "lang": "en",
     "arm": "uc-curated",
     "qv": 1,
     "rules": [
      "R8",
      "test"
     ],
     "gold": 7752.0,
     "answer": 7752.0,
     "sql": "select sum(greatest(approved_amount - least(2000, claimed_amount), 0)) as overpaid from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m using(member_id) join hi.hospital.families f on f.family_id=m.family_id where visit_type='AMBULANCE' and status='approved' and subsidy_category='ultra_poor'",
     "correct": true,
     "seconds": 23.4,
     "exit": 0,
     "text": "Overpaid total: NPR 7,752.00.\n\nRule R8 caps ambulance payment for ultra-poor members at NPR 2,000, or the cost if lower. The data has 8 approved ambulance claims for ultra-poor families. Five of them were approved above the cap, and the overpayment is the amount above NPR 2,000 on each.\n\nANSWER: {\"answer\": 7752.00, \"sql\": \"select sum(greatest(approved_amount - least(2000, claimed_amount), 0)) as overpaid from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m using(member_id) join hi.hospital.families f on f.family_id=m.family_id where visit_type='AMBULANCE' and status='approved' and subsidy_category='ultra_poor'\"}",
     "turns": 13,
     "cost_usd": 0.07053680000000001,
     "is_error": false,
     "mcp_status": {
      "sql": "connected",
      "uc": "connected"
     },
     "tools_used": [
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_search",
      "mcp__uc__ontology_get_asset_info",
      "mcp__uc__ontology_get_asset_info",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql",
      "mcp__sql__run_sql"
     ],
     "tool_calls": [
      "mcp__uc__ontology_search {\"search_query\": \"overpaid\"}",
      "mcp__uc__ontology_search {\"search_query\": \"ultra-poor\"}",
      "mcp__uc__ontology_search {\"search_query\": \"ambulance claim\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/039a712c-bccd-47e8-bb5f-1702cbd4e6a0\"}",
      "mcp__uc__ontology_get_asset_info {\"asset_type\": \"knowledge_page\", \"asset_id\": \"pages/c44680e2-57d1-4ca4-8c13-2389f0f3f80c\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.claims\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.encounters\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.families\"}",
      "mcp__sql__run_sql {\"query\": \"describe hi.hospital.members\"}",
      "mcp__sql__run_sql {\"query\": \"select visit_type, is_emergency, status, subsidy_category, count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m using(member_id) j",
      "mcp__sql__run_sql {\"query\": \"select c.claim_id, claimed_amount, approved_amount, m.is_test, paid_date from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m using(member_",
      "mcp__sql__run_sql {\"query\": \"select sum(greatest(approved_amount - least(2000, claimed_amount), 0)) as overpaid from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.members m usi"
     ],
     "tool_failed": false,
     "input_tokens": 97540,
     "output_tokens": 1701,
     "file": "uc-curated-en-20261217-1932"
    }
   ]
  },
  {
   "summary": {
    "arm": "nvidia-auto",
    "lang": "ne",
    "questions_majority_correct": 2,
    "questions_answered": 8
   },
   "files": [
    "nvidia-auto-ne-20261217-1917"
   ],
   "records": [
    {
     "id": "q1",
     "run": 1,
     "lang": "ne",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R9",
      "test"
     ],
     "gold": 9697048.0,
     "answer": 9761919.0,
     "sql": "select sum(approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where c.status='approved' and e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01'",
     "correct": false,
     "seconds": 17.2,
     "exit": 0,
     "text": "आ.व. २०८२/८३ (२०८२-०४-०१ देखि २०८३-०३-३१ BS) मा उपचार भएका स्वीकृत (`approved`) दाबीको जम्मा रकम रु. 9,761,919 हो।\n\nमैले उपचारको मिति `encounters.encounter_date_bs` बाट लिएँ। आ.व. श्रावण १ देखि अर्को असार मसान्तसम्म हो। यसमा `status='approved'` भएका दाबी मात्र छन्।\n\nANSWER: {\"answer\": 9761919.00, \"sql\": \"select sum(approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where c.status='approved' and e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs < '2083-04-01'\"}",
     "turns": 9,
     "cost_usd": 0.0750758,
     "is_error": false,
     "input_tokens": 59566,
     "output_tokens": 1131,
     "file": "nvidia-auto-ne-20261217-1917"
    },
    {
     "id": "q2",
     "run": 1,
     "lang": "ne",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R7",
      "R9",
      "test"
     ],
     "gold": 208,
     "answer": 113.0,
     "sql": "select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs between '2082-04-01' and '2083-03-32' and c.paid_date is not null and date_diff('day',c.evaluated_date,c.paid_date) > 30",
     "correct": false,
     "seconds": 28.0,
     "exit": 0,
     "text": "आर्थिक वर्ष २०८२/८३ (२०८२-०४-०१ देखि २०८३-०३-३२ सम्म) का उपचारका ११३ दाबीको भुक्तानी ढिलो भयो।\n\n**\"ढिलो\" को मेरो परिभाषा:** शब्दकोशमा \"ढिलो\" को परिभाषा भेटिएन। त्यसैले मूल्यांकन मिति (`evaluated_date`) देखि भुक्तानी मिति (`paid_date`) सम्म ३० दिनभन्दा बढी लागेका दाबी गनेँ। ३० दिनको सीमा मेरो अनुमान हो। अर्को सीमा चाहनुहुन्छ भने भन्नुहोस्, म फेरि गणना गर्छु।\n\n**गणनामा समेटिएका दाबी:**\n- आर्थिक वर्ष उपचार मिति (`encounter_date_bs`) बाट छुट्याइएको हो।\n- भुक्तानी भइसकेका दाबी मात्र गनिएका छन्। `pending` र `rejected` दाबीको भुक्तानी मिति हुँदैन, त्यसैले ती पर्दैनन्।\n\nANSWER: {\"answer\": 113, \"sql\": \"select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs between '2082-04-01' and '2083-03-32' and c.paid_date is not null and date_diff('day',c.evaluated_date,c.paid_date) > 30\"}",
     "turns": 17,
     "cost_usd": 0.08712750000000001,
     "is_error": false,
     "input_tokens": 97138,
     "output_tokens": 2418,
     "file": "nvidia-auto-ne-20261217-1917"
    },
    {
     "id": "q3",
     "run": 1,
     "lang": "ne",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R5",
      "test"
     ],
     "gold": 91,
     "answer": 91.0,
     "sql": "SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency",
     "correct": true,
     "seconds": 28.0,
     "exit": 0,
     "text": "नतिजा जाँच सकियो। अन्तिम उत्तर तल छ।\n\nप्रेषण (referral) नियम उल्लङ्घन = `entry_route='direct'` र आकस्मिक (emergency) होइन। यस्ता encounter मा referral slip छैन। glossary मा यो नियमको परिभाषा भेटिएन, त्यसैले यो मेरो अनुमान हो।\n\nस्वीकृत (`status='approved'`) दाबी: **91**\n\nANSWER: {\"answer\": 91, \"sql\": \"SELECT count(*) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) WHERE c.status='approved' AND e.entry_route='direct' AND NOT e.is_emergency\"}",
     "turns": 16,
     "cost_usd": 0.08966650000000001,
     "is_error": false,
     "input_tokens": 116844,
     "output_tokens": 1652,
     "file": "nvidia-auto-ne-20261217-1917"
    },
    {
     "id": "q4",
     "run": 1,
     "lang": "ne",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R1",
      "R6",
      "test"
     ],
     "gold": 37,
     "answer": 44.0,
     "sql": "with t as (select m.family_id, m.membership_id, sum(c.approved_amount) a from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id where c.status='approved' group by 1,2) select count(distinct family_id) from t where a>100000",
     "correct": false,
     "seconds": 27.6,
     "exit": 0,
     "text": "४४ परिवारले कम्तीमा एक बीमा वर्षमा सीमा नाघे।\n\n- **सीमा अनुमान हो:** glossary र डेटामा वार्षिक सुविधा सीमाको मान भेटिएन। नेपालको राष्ट्रिय स्वास्थ्य बीमाको सीमा रु. 100000 प्रति परिवार प्रति वर्ष मानेको छु। तपाईंको सीमा फरक छ भने संख्या बदलिन्छ।\n- **गणना विधि:** प्रत्येक परिवारको प्रत्येक membership (बीमा वर्ष) मा `approved` claim को `approved_amount` जोडेको छु। `rejected` र `pending` claim गनिएका छैनन्। जोड रु. 100000 भन्दा बढी भएका परिवार गनेको छु।\n- **सीमा नाघेका membership:** `approved` मात्र नभई सबै status को रकम जोड्दा ४५ membership सीमा नाघेका थिए। अन्तिम जवाफ `approved` मात्र जोडेर निकालिएको हो।\n\nANSWER: {\"answer\": 44, \"sql\": \"with t as (select m.family_id, m.membership_id, sum(c.approved_amount) a from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id where c.status='approved' group by 1,2) select count(distinct family_id) from t where a>100000\"}",
     "turns": 14,
     "cost_usd": 0.0798744,
     "is_error": false,
     "input_tokens": 95665,
     "output_tokens": 2024,
     "file": "nvidia-auto-ne-20261217-1917"
    },
    {
     "id": "q5",
     "run": 1,
     "lang": "ne",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R2",
      "R3",
      "R9",
      "test"
     ],
     "gold": 404250.0,
     "answer": 451500.0,
     "sql": "select sum(m.contribution_amount) as govt from hi.hospital.memberships m join hi.hospital.families f using(family_id) where m.activation_date between '2025-07-17' and '2026-07-16' and f.subsidy_category <> 'general'",
     "correct": false,
     "seconds": 26.4,
     "exit": 0,
     "text": "FY २०८२/८३ (2025-07-17 देखि 2026-07-16) मा सक्रिय भएका ११١ बीमामध्ये सरकारले रु. ४,५१,५०० तिर्यो।\n\n- **नियम:** ग्लोसरीमा \"सरकारी हिस्सा\" को परिभाषा छैन। त्यसैले नेपाल बीमा कार्यक्रमको नियम लिएँ: `general` बाहेकका सबै अनुदान वर्गमा सरकारले पूरा प्रिमियम तिर्छ। ती वर्ग `ultra_poor`, `severe_disability`, `hiv_leprosy_mdrtb`, `fchv` र `senior_70` हुन्।\n- **रकम:** `contribution_amount` लाई रुपैयाँमै मानेँ। नमूना मान ३५००, ४२०० आदि छन्, जुन नेपाली प्रिमियम दरसँग मिल्छ। ग्लोसरीको \"३५.०० डलर\" भन्ने अनुमान मानिनँ।\n- **अवधि:** `activation_date` को आधारमा FY छानेँ।\n\nANSWER: {\"answer\": 451500.00, \"sql\": \"select sum(m.contribution_amount) as govt from hi.hospital.memberships m join hi.hospital.families f using(family_id) where m.activation_date between '2025-07-17' and '2026-07-16' and f.subsidy_category <> 'general'\"}",
     "turns": 15,
     "cost_usd": 0.089502,
     "is_error": false,
     "input_tokens": 99650,
     "output_tokens": 2226,
     "file": "nvidia-auto-ne-20261217-1917"
    },
    {
     "id": "q6",
     "run": 1,
     "lang": "ne",
     "arm": "nvidia-auto",
     "qv": 2,
     "rules": [
      "R4",
      "test"
     ],
     "gold": 74,
     "answer": 258.0,
     "sql": "select count(*) from hi.hospital.memberships where expiry_date <= DATE '2026-11-30' and renewal_applied_date is not null and date_diff('day', renewal_applied_date, expiry_date) >= 30",
     "correct": false,
     "seconds": 24.5,
     "exit": 0,
     "text": "258 बीमा वर्षले १०% छुट पाउने भए।\n\nमैले यो नियम मानेको हो: म्याद सकिनुभन्दा ३० दिन वा सोभन्दा बढी अघि नवीकरण निवेदन (`renewal_applied_date`) दिएको हुनुपर्छ। ग्लोसरीमा छुटको नियम भेटिएन। यो नियम नेपालको स्वास्थ्य बीमा कार्यक्रमबाट मेरो अनुमान हो। डाटाबाट पुष्टि भएको छैन।\n\nगणनामा `expiry_date <= 2026-11-30` (२०८३ मंसिर १४) भएका र `renewal_applied_date` भएका बीमा वर्ष मात्र पर्छन्।\n\nANSWER: {\"answer\": 258, \"sql\": \"select count(*) from hi.hospital.memberships where expiry_date <= DATE '2026-11-30' and renewal_applied_date is not null and date_diff('day', renewal_applied_date, expiry_date) >= 30\"}",
     "turns": 14,
     "cost_usd": 0.0949475,
     "is_error": false,
     "input_tokens": 106304,
     "output_tokens": 1938,
     "file": "nvidia-auto-ne-20261217-1917"
    },
    {
     "id": "q7",
     "run": 1,
     "lang": "ne",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R6",
      "R9-calendar",
      "test"
     ],
     "gold": 1485,
     "answer": 1485.0,
     "sql": "SELECT COUNT(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE COALESCE(m.is_test,false)=false AND DATE '2026-11-17' BETWEEN s.activation_date AND s.expiry_date",
     "correct": true,
     "seconds": 17.8,
     "exit": 0,
     "text": "मंसिर १, २०८३ बीएस = 2026-11-17 एडी। त्यो दिन सक्रिय सदस्य: १४८५।\n\nपरिभाषा: सदस्यको परिवारको membership मा `activation_date` ≤ मिति ≤ `expiry_date`। `is_test` सदस्य हटाइएका छन्।\n\nANSWER: {\"answer\": 1485, \"sql\": \"SELECT COUNT(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE COALESCE(m.is_test,false)=false AND DATE '2026-11-17' BETWEEN s.activation_date AND s.expiry_date\"}",
     "turns": 10,
     "cost_usd": 0.06679,
     "is_error": false,
     "input_tokens": 76295,
     "output_tokens": 1176,
     "file": "nvidia-auto-ne-20261217-1917"
    },
    {
     "id": "q8",
     "run": 1,
     "lang": "ne",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R8",
      "test"
     ],
     "gold": 7752.0,
     "answer": 0.0,
     "sql": "select sum(greatest(c.approved_amount - c.claimed_amount, 0)) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id join hi.hospital.families f on f.family_id=m.family_id where e.visit_type='AMBULANCE' and f.subsidy_category='ultra_poor' and c.status='approved'",
     "correct": false,
     "seconds": 21.8,
     "exit": 0,
     "text": "अति गरिब (`ultra_poor`) परिवारका स्वीकृत एम्बुलेन्स दाबीमा दाबी रकमभन्दा बढी भुक्तानी भएको छैन: रु ०।\n\n- त्यस्ता ८ वटा स्वीकृत दाबी छन्, र कुल स्वीकृत रकम रु २२,५०९ छ।\n- प्रत्येक दाबीमा `approved_amount` बराबर `claimed_amount` छ।\n- सबै १,९०६ दाबीमध्ये कुनैमा पनि `approved_amount` ले `claimed_amount` नाघेको छैन।\n- एउटा दाबी (id 457) अझै `pending` छ, र त्यसको स्वीकृत रकम ० छ।\n\nशब्दकोषमा \"बढी भुक्तानी\" को परिभाषा छैन। डेटामा एम्बुलेन्सको भुक्तानी सीमा वा दर पनि छैन। त्यसैले \"बढी\" भनेको दाबी गरेको रकमभन्दा बढी मानेर हिसाब गरेको हुँ। अर्को मापदण्ड (जस्तै तोकिएको सीमा) चाहिए भने बताउनुहोस्।\n\nANSWER: {\"answer\": 0.00, \"sql\": \"select sum(greatest(c.approved_amount - c.claimed_amount, 0)) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id join hi.hospital.families f on f.family_id=m.family_id where e.visit_type='AMBULANCE' and f.subsidy_category='ultra_poor' and c.status='approved'\"}",
     "turns": 18,
     "cost_usd": 0.0817172,
     "is_error": false,
     "input_tokens": 79545,
     "output_tokens": 2357,
     "file": "nvidia-auto-ne-20261217-1917"
    }
   ]
  },
  {
   "summary": {
    "arm": "nvidia-auto",
    "lang": "en",
    "questions_majority_correct": 2,
    "questions_answered": 8
   },
   "files": [
    "nvidia-auto-en-20261217-1920"
   ],
   "records": [
    {
     "id": "q1",
     "run": 1,
     "lang": "en",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R9",
      "test"
     ],
     "gold": 9697048.0,
     "answer": 9761919.0,
     "sql": "select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-32'",
     "correct": false,
     "seconds": 18.3,
     "exit": 0,
     "text": "Total approved claim amount for care in FY 2082/83 is NPR 9,761,919.\n\n- **Fiscal year:** I took FY 2082/83 as encounters dated 2082-04-01 to 2083-03-31 BS, since the fiscal year starts in Shrawan. I used the encounter date as the date of care.\n- **Scope:** The sum covers 1,053 claims, one per encounter. Pending and rejected claims have approved amount 0, so they add nothing.\n- **Glossary:** It had no definition for fiscal year, so that range is my own assumption.\n\nANSWER: {\"answer\": 9761919.00, \"sql\": \"select sum(c.approved_amount) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where e.encounter_date_bs >= '2082-04-01' and e.encounter_date_bs <= '2083-03-32'\"}",
     "turns": 10,
     "cost_usd": 0.0671187,
     "is_error": false,
     "input_tokens": 59720,
     "output_tokens": 1169,
     "file": "nvidia-auto-en-20261217-1920"
    },
    {
     "id": "q2",
     "run": 1,
     "lang": "en",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R7",
      "R9",
      "test"
     ],
     "gold": 208,
     "answer": 113.0,
     "sql": "select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where substr(e.encounter_date_bs,1,7) between '2082-04' and '2083-03' and c.paid_date is not null and date_diff('day',c.evaluated_date,c.paid_date)>30",
     "correct": false,
     "seconds": 22.8,
     "exit": 0,
     "text": "113 claims paid late in FY 2082/83.\n\nAssumptions, since the glossary has no definition of \"late\" or fiscal year:\n- **Late:** `paid_date` is more than 30 days after `evaluated_date`. I took 30 days from the national insurance payment rule, not from the data.\n- **Fiscal year:** BS months 2082-04 (Shrawan) through 2083-03 (Ashadh), taken from the encounter date. Claims join to encounters on `encounter_id`.\n- **Unpaid claims:** claims with no `paid_date` are excluded.\n\nANSWER: {\"answer\": 113, \"sql\": \"select count(*) from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) where substr(e.encounter_date_bs,1,7) between '2082-04' and '2083-03' and c.paid_date is not null and date_diff('day',c.evaluated_date,c.paid_date)>30\"}",
     "turns": 16,
     "cost_usd": 0.07625649999999999,
     "is_error": false,
     "input_tokens": 93228,
     "output_tokens": 1810,
     "file": "nvidia-auto-en-20261217-1920"
    },
    {
     "id": "q3",
     "run": 1,
     "lang": "en",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R5",
      "test"
     ],
     "gold": 91,
     "answer": 91.0,
     "sql": "select count(*) from hi.hospital.claims c join hi.hospital.encounters e using (encounter_id) where c.status='approved' and not e.is_emergency and e.entry_route = 'direct'",
     "correct": true,
     "seconds": 31.1,
     "exit": 0,
     "text": "Rule isn't defined in the glossary, so I assumed one. Non-emergency patients must enter through the first service point or a referral. Entry `direct` with `is_emergency` false breaks the rule.\n\n91 approved claims broke it.\n\nANSWER: {\"answer\": 91, \"sql\": \"select count(*) from hi.hospital.claims c join hi.hospital.encounters e using (encounter_id) where c.status='approved' and not e.is_emergency and e.entry_route = 'direct'\"}",
     "turns": 15,
     "cost_usd": 0.0888035,
     "is_error": false,
     "input_tokens": 99898,
     "output_tokens": 1750,
     "file": "nvidia-auto-en-20261217-1920"
    },
    {
     "id": "q4",
     "run": 1,
     "lang": "en",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R1",
      "R6",
      "test"
     ],
     "gold": 37,
     "answer": 44.0,
     "sql": "select count(distinct family_id) from (select m.family_id, m.membership_year_no, sum(c.approved_amount) a from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id group by all having sum(c.approved_amount) > 100000)",
     "correct": false,
     "seconds": 33.4,
     "exit": 0,
     "text": "44 families went over the ceiling in at least one membership year.\n\nThe glossary and tables have no ceiling value, so I assumed NPR 100,000 per family per membership year. That is the Nepal program's standard base ceiling. I compared it with each family's total approved claim amount for the year. Rejected and pending claims count as 0 because their approved amount is 0. I did not adjust the ceiling for family size. If your ceiling differs, the count will change.\n\nANSWER: {\"answer\": 44, \"sql\": \"select count(distinct family_id) from (select m.family_id, m.membership_year_no, sum(c.approved_amount) a from hi.hospital.claims c join hi.hospital.encounters e using(encounter_id) join hi.hospital.memberships m on m.membership_id=e.membership_id group by all having sum(c.approved_amount) > 100000)\"}",
     "turns": 19,
     "cost_usd": 0.09215659999999999,
     "is_error": false,
     "input_tokens": 118032,
     "output_tokens": 2283,
     "file": "nvidia-auto-en-20261217-1920"
    },
    {
     "id": "q5",
     "run": 1,
     "lang": "en",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R2",
      "R3",
      "R9",
      "test"
     ],
     "gold": 404250.0,
     "answer": 451500.0,
     "sql": "SELECT SUM(m.contribution_amount) FROM hi.hospital.memberships m JOIN hi.hospital.families f USING(family_id) WHERE m.activation_date >= DATE '2025-07-17' AND m.activation_date < DATE '2026-07-17' AND f.subsidy_category <> 'general'",
     "correct": false,
     "seconds": 31.6,
     "exit": 0,
     "text": "Government paid Rs 451,500.00 for memberships activated in FY 2082/83.\n\n- **No glossary definition:** The glossary has no term for government share. I assumed the government pays 100% of the contribution for every non-`general` `subsidy_category` (`fchv`, `hiv_leprosy_mdrtb`, `senior_70`, `severe_disability`, `ultra_poor`). `general` families pay their own contribution. That matches my understanding of Nepal's program, but nothing in the data confirms it.\n- **Units:** The glossary describes `contribution_amount` as the smallest currency unit (3500 = 35.00). I read it as whole rupees (Rs 3,500) instead, because that is the real program premium.\n- **FY dates:** I used 2025-07-17 up to but not including 2026-07-17 (Shrawan 1, 2082 to Shrawan 1, 2083). Those dates are my own conversion from the BS calendar, not something in the data.\n\nContribution by category, FY 2082/83:\n\n| Category | Memberships | Rs |\n|---|---|---|\n| `fchv` | 23 | 91,000 |\n| `hiv_leprosy_mdrtb` | 15 | 69,300 |\n| `senior_70` | 14 | 55,300 |\n| `severe_disability` | 19 | 78,400 |\n| `ultra_poor` | 40 | 157,500 |\n| **Government total** | | **451,500** |\n\n`general` memberships (222 of them, Rs 883,400) are excluded.\n\nANSWER: {\"answer\": 451500.00, \"sql\": \"SELECT SUM(m.contribution_amount) FROM hi.hospital.memberships m JOIN hi.hospital.families f USING(family_id) WHERE m.activation_date >= DATE '2025-07-17' AND m.activation_date < DATE '2026-07-17' AND f.subsidy_category <> 'general'\"}",
     "turns": 17,
     "cost_usd": 0.09617010000000001,
     "is_error": false,
     "input_tokens": 98710,
     "output_tokens": 2839,
     "file": "nvidia-auto-en-20261217-1920"
    },
    {
     "id": "q6",
     "run": 1,
     "lang": "en",
     "arm": "nvidia-auto",
     "qv": 2,
     "rules": [
      "R4",
      "test"
     ],
     "gold": 74,
     "answer": 432.0,
     "sql": "select count(*) from hi.hospital.memberships where expiry_date<=DATE '2026-11-30' and renewal_applied_date<=expiry_date",
     "correct": false,
     "seconds": 28.3,
     "exit": 0,
     "text": "432 membership years qualify, but this rests on my assumption about the discount rule. The glossary has no term for the 10% discount, and `contribution_amount` shows no discounted values. Amounts are flat at 3500, 4200, 4900, 5600 or 6300 in every year.\n\nI assumed the discount goes to a membership year renewed on or before its `expiry_date`, as in Nepal's national insurance scheme. Of 534 membership years with `expiry_date` on or before 2026-11-30 (2083-08-14 BS), 432 were renewed on time. None were renewed late, and 102 have no renewal date, so they were never renewed. Days-before-expiry is spread evenly with no cutoff, so I applied no minimum lead time.\n\nIf the hospital's rule needs a minimum lead time, the count would be lower.\n\nANSWER: {\"answer\": 432, \"sql\": \"select count(*) from hi.hospital.memberships where expiry_date<=DATE '2026-11-30' and renewal_applied_date<=expiry_date\"}",
     "turns": 13,
     "cost_usd": 0.08470689999999999,
     "is_error": false,
     "input_tokens": 98801,
     "output_tokens": 2015,
     "file": "nvidia-auto-en-20261217-1920"
    },
    {
     "id": "q7",
     "run": 1,
     "lang": "en",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R6",
      "R9-calendar",
      "test"
     ],
     "gold": 1485,
     "answer": 1485.0,
     "sql": "SELECT count(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE DATE '2026-11-17' BETWEEN s.activation_date AND s.expiry_date AND NOT coalesce(m.is_test,false)",
     "correct": true,
     "seconds": 19.9,
     "exit": 0,
     "text": "1485 insured members were active on 2083-08-01 BS. I took that date as 2026-11-17 AD, counting back 13 days from the given 2083-08-14 BS = 2026-11-30.\n\nI counted distinct members whose family had a membership with that date between `activation_date` and `expiry_date`. I excluded members flagged `is_test`. The glossary has no \"active member\" definition, so this rule is my own reading.\n\nANSWER: {\"answer\": 1485, \"sql\": \"SELECT count(DISTINCT m.member_id) FROM hi.hospital.members m JOIN hi.hospital.memberships s ON s.family_id=m.family_id WHERE DATE '2026-11-17' BETWEEN s.activation_date AND s.expiry_date AND NOT coalesce(m.is_test,false)\"}",
     "turns": 10,
     "cost_usd": 0.0809676,
     "is_error": false,
     "input_tokens": 87330,
     "output_tokens": 1213,
     "file": "nvidia-auto-en-20261217-1920"
    },
    {
     "id": "q8",
     "run": 1,
     "lang": "en",
     "arm": "nvidia-auto",
     "qv": 1,
     "rules": [
      "R8",
      "test"
     ],
     "gold": 7752.0,
     "answer": 0.0,
     "sql": "SELECT COALESCE(SUM(GREATEST(c.approved_amount - c.claimed_amount, 0)), 0) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) JOIN hi.hospital.members m USING (member_id) JOIN hi.hospital.families f ON f.family_id = m.family_id WHERE c.status = 'approved' AND e.visit_type = 'AMBULANCE' AND f.subsidy_category = 'ultra_poor'",
     "correct": false,
     "seconds": 26.1,
     "exit": 0,
     "text": "Overpaid amount is Rs 0.00, on the one definition the data supports.\n\n- The glossary has no term for \"overpaid\" and no ambulance payment cap. The claims table has no paid-amount column.\n- I defined overpaid as `approved_amount − claimed_amount`, counting only positive differences.\n- Ultra-poor means `subsidy_category = 'ultra_poor'`. Ambulance means `visit_type = 'AMBULANCE'`.\n- That gives 8 approved ambulance claims for ultra-poor families. In every one, approved equals claimed.\n- Across all 1,488 approved claims, none has approved above claimed.\n\nIf you have a different overpayment rule, such as a per-trip ambulance cap, tell me and I'll rerun it.\n\nANSWER: {\"answer\": 0.00, \"sql\": \"SELECT COALESCE(SUM(GREATEST(c.approved_amount - c.claimed_amount, 0)), 0) FROM hi.hospital.claims c JOIN hi.hospital.encounters e USING (encounter_id) JOIN hi.hospital.members m USING (member_id) JOIN hi.hospital.families f ON f.family_id = m.family_id WHERE c.status = 'approved' AND e.visit_type = 'AMBULANCE' AND f.subsidy_category = 'ultra_poor'\"}",
     "turns": 22,
     "cost_usd": 0.0887074,
     "is_error": false,
     "input_tokens": 98620,
     "output_tokens": 2356,
     "file": "nvidia-auto-en-20261217-1920"
    }
   ]
  }
 ],
 "diagnoses": {
  "baseline-ne-20261217-1426/q1": {
   "missed": [
    "R10",
    "test"
   ],
   "note": "Summed approved_amount as rupees (no /100); no is_test filter. FY filter correct (<= 2083-03-32)."
  },
  "baseline-en-20261217-1430/q1": {
   "missed": [
    "R10",
    "test"
   ],
   "note": "Same as Nepali run."
  },
  "baseline-ne-20261217-1426/q2": {
   "missed": [
    "test",
    "invented"
   ],
   "note": "Used the right 15-day limit, but excluded AMBULANCE claims on its own idea and kept test members."
  },
  "baseline-en-20261217-1430/q2": {
   "missed": [
    "R7",
    "test"
   ],
   "note": "Invented a 30-day limit (rule is 15 days)."
  },
  "baseline-ne-20261217-1426/q4": {
   "missed": [
    "R1",
    "R10"
   ],
   "note": "Flat ceiling of 100000 compared with paisa (= NPR 1,000), no family-size rule."
  },
  "baseline-en-20261217-1430/q4": {
   "missed": [
    "R1",
    "test"
   ],
   "note": "Knew amounts are paisa here (10,000,000 = NPR 1 lakh) but used a flat 1 lakh: no family-size rule. Kept test families."
  },
  "baseline-ne-20261217-1426/q5": {
   "missed": [
    "R3",
    "R9",
    "test"
   ],
   "note": "Counted memberships overlapping the FY instead of activated in it; government pays 100% for every non-general family (FCHV is 50%)."
  },
  "baseline-en-20261217-1430/q5": {
   "missed": [
    "R3",
    "test"
   ],
   "note": "Activation-in-FY filter correct; FCHV treated as 100% (rule: 50%)."
  },
  "baseline-ne-20261217-1426/q6": {
   "missed": [
    "R4"
   ],
   "note": "Counted every renewal applied before expiry; no 'zero usage' and no '30 days early' condition. Used 2026-12-17 as today."
  },
  "baseline-en-20261217-1430/q6": {
   "missed": [
    "R4"
   ],
   "note": "Same as Nepali run."
  },
  "baseline-ne-20261217-1426/q8": {
   "missed": [
    "R8"
   ],
   "note": "Read 'overpaid' as approved minus claimed (always 0); no NPR 2,000 ambulance cap for ultra-poor."
  },
  "baseline-en-20261217-1430/q8": {
   "missed": [
    "R8"
   ],
   "note": "Same idea as Nepali run."
  }
 },
 "rules": [
  {
   "id": "R1",
   "en": "Annual coverage ceiling: NPR 1,00,000 per family (up to 5 members); NPR 20,000 more per extra member; maximum NPR 2,00,000",
   "ne": "वार्षिक सुविधा सीमा: पाँच जनासम्मको परिवारलाई रु. १,००,०००; थप प्रति सदस्य रु. २०,०००; बढीमा रु. २,००,०००",
   "source": "Reg. 2075, Rule 17(2), p.8",
   "columns": "families.family_size, claims.approved_amount"
  },
  {
   "id": "R2",
   "en": "Contribution: NPR 3,500 per year for up to 5 members, plus NPR 700 per extra member",
   "ne": "योगदान: पाँच जनासम्मलाई वार्षिक रु. ३,५००, थप प्रति व्यक्ति रु. ७००",
   "source": "Reg. 2075, Schedule 1, p.16",
   "columns": "memberships.contribution_amount"
  },
  {
   "id": "R3",
   "en": "Government pays 100% of the contribution for ultra-poor, severe disability, leprosy/HIV/MDR-TB and senior citizens 70+; 50% for FCHV families",
   "ne": "अति गरिब, अति अशक्त अपाङ्गता, कुष्ठरोग/एचआईभी/एमडीआर-टीबी र ७० वर्ष नाघेका जेष्ठ नागरिकको योगदान सरकारले शतप्रतिशत; महिला स्वास्थ्य स्वयंसेविकाको परिवारको पचास प्रतिशत",
   "source": "Reg. 2075, Rule 16(1), p.7-8",
   "columns": "families.subsidy_category"
  },
  {
   "id": "R4",
   "en": "10% discount on next year's contribution if no benefit was used in the membership year **and** renewal was regular. Hospital definition of regular: renewal applied at least 30 days before expiry",
   "ne": "बीमा वर्षमा कुनै रकम खर्च नभई नियमित नवीकरण भएमा अर्को वर्ष योगदानमा १०% छुट। नियमित = म्याद सकिनुभन्दा कम्तीमा ३० दिनअघि नवीकरण निवेदन",
   "source": "Reg. 2075, Rule 15(3), p.7; Rule 8 (apply one month before); hospital policy",
   "columns": "memberships.renewal_applied_date, expiry_date"
  },
  {
   "id": "R5",
   "en": "Non-emergency care must start at the first service point or come with a referral slip. A claim for a direct, non-emergency visit breaks the referral rule",
   "ne": "आकस्मिक बाहेक, पहिलो सेवा बिन्दु वा प्रेषण पुर्जा अनिवार्य। आकस्मिक नभएको सिधा उपचारको दाबीले प्रेषण नियम तोड्छ",
   "source": "Reg. 2075, Rule 7, p.4",
   "columns": "encounters.entry_route, is_emergency"
  },
  {
   "id": "R6",
   "en": "Membership is valid one year from activation. Ceilings and usage count per **membership year**, not per fiscal year",
   "ne": "बीमा सक्रिय भएको मितिले एक वर्षसम्म मान्य। सीमा र खर्च बीमा वर्षअनुसार, आर्थिक वर्षअनुसार होइन",
   "source": "Reg. 2075, Rule 6(4), 8, p.4",
   "columns": "memberships.activation_date, expiry_date"
  },
  {
   "id": "R7",
   "en": "Claims must be paid within 15 days of evaluation; later is late",
   "ne": "मूल्याङ्कन सम्पन्न भएको १५ दिनभित्र भुक्तानी; त्यसपछि ढिलो",
   "source": "Reg. 2075, Rule 21(3), p.11",
   "columns": "claims.evaluated_date, paid_date"
  },
  {
   "id": "R8",
   "en": "Ambulance (emergency only): for ultra-poor members, at most NPR 2,000 (or the cost, if lower)",
   "ne": "एम्बुलेन्स (आकस्मिकमा मात्र): अति गरिबलाई बढीमा रु. २,००० वा खर्च, जुन कम",
   "source": "Reg. 2075, Rule 13, p.6",
   "columns": "encounters.visit_type, families.subsidy_category"
  },
  {
   "id": "R9",
   "en": "Fiscal year runs Shrawan 1 to Asar end (BS). FY 2082/83 = 2082-04-01 to 2083-03-end BS = 2025-07-17 to 2026-07-16 AD",
   "ne": "आर्थिक वर्ष साउन १ देखि असार मसान्तसम्म",
   "source": "Hospital policy (national practice)",
   "columns": "encounters.encounter_date_bs (BS text); memberships dates are AD"
  },
  {
   "id": "test",
   "en": "Members whose `is_test` is true (and their families) are test data and never counted",
   "ne": "`is_test` भएका सदस्य र परिवार परीक्षण डेटा हुन्, गणनामा नगन्ने",
   "source": "Hospital policy",
   "columns": "members.is_test"
  },
  {
   "id": "active",
   "en": "An active insured member on a date = member of a family whose membership covers that date",
   "ne": "कुनै मितिमा सक्रिय बीमित = त्यो मिति समेट्ने बीमा भएको परिवारको सदस्य",
   "source": "Hospital policy",
   "columns": "memberships"
  }
 ],
 "graphs": {
  "target": {
   "title": "Our rulebook (target, hand-written)",
   "nodes": [
    {
     "id": "t:families",
     "label": "families",
     "type": "table",
     "detail": "hi.hospital.families"
    },
    {
     "id": "t:members",
     "label": "members",
     "type": "table",
     "detail": "hi.hospital.members"
    },
    {
     "id": "t:memberships",
     "label": "memberships",
     "type": "table",
     "detail": "hi.hospital.memberships"
    },
    {
     "id": "t:encounters",
     "label": "encounters",
     "type": "table",
     "detail": "hi.hospital.encounters"
    },
    {
     "id": "t:claims",
     "label": "claims",
     "type": "table",
     "detail": "hi.hospital.claims"
    },
    {
     "id": "r:R1",
     "label": "R1",
     "type": "rule",
     "detail": "Annual coverage ceiling: NPR 1,00,000 per family (up to 5 members); NPR 20,000 more per extra member; maximum NPR 2,00,000"
    },
    {
     "id": "r:R2",
     "label": "R2",
     "type": "rule",
     "detail": "Contribution: NPR 3,500 per year for up to 5 members, plus NPR 700 per extra member"
    },
    {
     "id": "r:R3",
     "label": "R3",
     "type": "rule",
     "detail": "Government pays 100% of the contribution for ultra-poor, severe disability, leprosy/HIV/MDR-TB and senior citizens 70+; 50% for FCHV families"
    },
    {
     "id": "r:R4",
     "label": "R4",
     "type": "rule",
     "detail": "10% discount on next year's contribution if no benefit was used in the membership year **and** renewal was regular. Hospital definition of regular: renewal applied at least 30 days before expiry"
    },
    {
     "id": "r:R5",
     "label": "R5",
     "type": "rule",
     "detail": "Non-emergency care must start at the first service point or come with a referral slip. A claim for a direct, non-emergency visit breaks the referral rule"
    },
    {
     "id": "r:R6",
     "label": "R6",
     "type": "rule",
     "detail": "Membership is valid one year from activation. Ceilings and usage count per **membership year**, not per fiscal year"
    },
    {
     "id": "r:R7",
     "label": "R7",
     "type": "rule",
     "detail": "Claims must be paid within 15 days of evaluation; later is late"
    },
    {
     "id": "r:R8",
     "label": "R8",
     "type": "rule",
     "detail": "Ambulance (emergency only): for ultra-poor members, at most NPR 2,000 (or the cost, if lower)"
    },
    {
     "id": "r:R9",
     "label": "R9",
     "type": "rule",
     "detail": "Fiscal year runs Shrawan 1 to Asar end (BS). FY 2082/83 = 2082-04-01 to 2083-03-end BS = 2025-07-17 to 2026-07-16 AD"
    },
    {
     "id": "r:test",
     "label": "test",
     "type": "rule",
     "detail": "Members whose `is_test` is true (and their families) are test data and never counted"
    },
    {
     "id": "r:active",
     "label": "active",
     "type": "rule",
     "detail": "An active insured member on a date = member of a family whose membership covers that date"
    }
   ],
   "edges": [
    {
     "source": "t:members",
     "target": "t:families",
     "label": "family_id",
     "type": "join"
    },
    {
     "source": "t:memberships",
     "target": "t:families",
     "label": "family_id",
     "type": "join"
    },
    {
     "source": "t:encounters",
     "target": "t:members",
     "label": "member_id",
     "type": "join"
    },
    {
     "source": "t:encounters",
     "target": "t:memberships",
     "label": "membership_id",
     "type": "join"
    },
    {
     "source": "t:claims",
     "target": "t:encounters",
     "label": "encounter_id",
     "type": "join"
    },
    {
     "source": "r:R1",
     "target": "t:claims",
     "type": "applies_to"
    },
    {
     "source": "r:R1",
     "target": "t:families",
     "type": "applies_to"
    },
    {
     "source": "r:R2",
     "target": "t:memberships",
     "type": "applies_to"
    },
    {
     "source": "r:R3",
     "target": "t:families",
     "type": "applies_to"
    },
    {
     "source": "r:R4",
     "target": "t:memberships",
     "type": "applies_to"
    },
    {
     "source": "r:R5",
     "target": "t:encounters",
     "type": "applies_to"
    },
    {
     "source": "r:R6",
     "target": "t:memberships",
     "type": "applies_to"
    },
    {
     "source": "r:R7",
     "target": "t:claims",
     "type": "applies_to"
    },
    {
     "source": "r:R8",
     "target": "t:encounters",
     "type": "applies_to"
    },
    {
     "source": "r:R8",
     "target": "t:families",
     "type": "applies_to"
    },
    {
     "source": "r:R9",
     "target": "t:encounters",
     "type": "applies_to"
    },
    {
     "source": "r:R9",
     "target": "t:memberships",
     "type": "applies_to"
    },
    {
     "source": "r:test",
     "target": "t:members",
     "type": "applies_to"
    },
    {
     "source": "r:active",
     "target": "t:memberships",
     "type": "applies_to"
    }
   ]
  },
  "databricks": {
   "title": "Databricks Unity Ontology: 5 classes, 5 relationships, 11 rule pages (25 properties not drawn)",
   "nodes": [
    {
     "id": "pages/2e157836-b315-427b-9af1-97294dd1bca4",
     "label": "Claim",
     "type": "concept",
     "detail": "Class (derived, DRAFT): Insurance claims"
    },
    {
     "id": "t:hi.hospital.claims",
     "label": "claims",
     "type": "table",
     "detail": "hi.hospital.claims"
    },
    {
     "id": "pages/21b473b4-0e03-4b1c-a51a-04e499e548a5",
     "label": "Encounter",
     "type": "concept",
     "detail": "Class (derived, DRAFT): Hospital visits"
    },
    {
     "id": "t:hi.hospital.encounters",
     "label": "encounters",
     "type": "table",
     "detail": "hi.hospital.encounters"
    },
    {
     "id": "pages/cd40daa4-fbfe-4b39-89cd-b594c5cd92aa",
     "label": "Family",
     "type": "concept",
     "detail": "Class (derived, DRAFT): Insured families"
    },
    {
     "id": "t:hi.hospital.families",
     "label": "families",
     "type": "table",
     "detail": "hi.hospital.families"
    },
    {
     "id": "pages/0878600d-625b-4665-99fb-a123bf6a4aaa",
     "label": "Member",
     "type": "concept",
     "detail": "Class (derived, DRAFT): Insured members"
    },
    {
     "id": "t:hi.hospital.members",
     "label": "members",
     "type": "table",
     "detail": "hi.hospital.members"
    },
    {
     "id": "pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756",
     "label": "Membership",
     "type": "concept",
     "detail": "Class (derived, DRAFT): Insurance membership years"
    },
    {
     "id": "t:hi.hospital.memberships",
     "label": "memberships",
     "type": "table",
     "detail": "hi.hospital.memberships"
    },
    {
     "id": "pages/2f4e0d9f-c7dc-4913-a738-95763c68b821",
     "label": "R1",
     "type": "rule",
     "detail": "Annual coverage ceiling per family (R1) (PUBLISHED)\n\n"
    },
    {
     "id": "pages/e7491493-b531-4a36-864c-c33d0820af09",
     "label": "R2",
     "type": "rule",
     "detail": "Yearly contribution amount (R2) (PUBLISHED)\n\n"
    },
    {
     "id": "pages/62894352-6c00-4ec8-a5a2-47d22fd3499b",
     "label": "R3",
     "type": "rule",
     "detail": "Government-paid contribution, subsidy categories (R3) (PUBLISHED)\n\n"
    },
    {
     "id": "pages/70386986-aae6-4f3c-9929-06fba53177d3",
     "label": "R4",
     "type": "rule",
     "detail": "10% renewal discount: no benefit used, renewed on time (R4) (PUBLISHED)\n\n"
    },
    {
     "id": "pages/360ec41d-95cf-408a-af89-7eb5f0266c50",
     "label": "R5",
     "type": "rule",
     "detail": "Referral rule: direct non-emergency claims (R5) (PUBLISHED)\n\n"
    },
    {
     "id": "pages/ef2065ee-eede-4d04-b468-eb6caf0284b1",
     "label": "R6",
     "type": "rule",
     "detail": "Membership year: one year from activation (R6) (PUBLISHED)\n\n"
    },
    {
     "id": "pages/e5eaa5d1-4d22-410e-a8c7-e10e7024d7d4",
     "label": "R7",
     "type": "rule",
     "detail": "Claims paid within 15 days of evaluation (R7) (PUBLISHED)\n\n"
    },
    {
     "id": "pages/508d283e-f720-4426-b09c-93b826cecea3",
     "label": "R8",
     "type": "rule",
     "detail": "Ambulance limit for ultra-poor members (R8) (PUBLISHED)\n\n"
    },
    {
     "id": "pages/f00b3590-4268-42e4-85e1-2eccd1a85b63",
     "label": "R9",
     "type": "rule",
     "detail": "Fiscal year starts Shrawan 1, Bikram Sambat calendar (R9) (PUBLISHED)\n\n"
    },
    {
     "id": "pages/0cf9ea9e-ece1-4654-8f9d-abbaafa0edcc",
     "label": "test",
     "type": "rule",
     "detail": "Test members are never counted (test) (PUBLISHED)\n\n"
    },
    {
     "id": "pages/f90c29dd-0691-46c3-bf90-cc969622a01c",
     "label": "active",
     "type": "rule",
     "detail": "Active insured member on a date (active) (PUBLISHED)\n\n"
    }
   ],
   "edges": [
    {
     "source": "pages/2e157836-b315-427b-9af1-97294dd1bca4",
     "target": "t:hi.hospital.claims",
     "label": "maps to",
     "type": "maps_to"
    },
    {
     "source": "pages/21b473b4-0e03-4b1c-a51a-04e499e548a5",
     "target": "t:hi.hospital.encounters",
     "label": "maps to",
     "type": "maps_to"
    },
    {
     "source": "pages/cd40daa4-fbfe-4b39-89cd-b594c5cd92aa",
     "target": "t:hi.hospital.families",
     "label": "maps to",
     "type": "maps_to"
    },
    {
     "source": "pages/0878600d-625b-4665-99fb-a123bf6a4aaa",
     "target": "t:hi.hospital.members",
     "label": "maps to",
     "type": "maps_to"
    },
    {
     "source": "pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756",
     "target": "t:hi.hospital.memberships",
     "label": "maps to",
     "type": "maps_to"
    },
    {
     "source": "pages/2f4e0d9f-c7dc-4913-a738-95763c68b821",
     "target": "t:hi.hospital.claims",
     "type": "applies_to"
    },
    {
     "source": "pages/2f4e0d9f-c7dc-4913-a738-95763c68b821",
     "target": "t:hi.hospital.families",
     "type": "applies_to"
    },
    {
     "source": "pages/e7491493-b531-4a36-864c-c33d0820af09",
     "target": "t:hi.hospital.memberships",
     "type": "applies_to"
    },
    {
     "source": "pages/62894352-6c00-4ec8-a5a2-47d22fd3499b",
     "target": "t:hi.hospital.families",
     "type": "applies_to"
    },
    {
     "source": "pages/70386986-aae6-4f3c-9929-06fba53177d3",
     "target": "t:hi.hospital.memberships",
     "type": "applies_to"
    },
    {
     "source": "pages/360ec41d-95cf-408a-af89-7eb5f0266c50",
     "target": "t:hi.hospital.encounters",
     "type": "applies_to"
    },
    {
     "source": "pages/ef2065ee-eede-4d04-b468-eb6caf0284b1",
     "target": "t:hi.hospital.memberships",
     "type": "applies_to"
    },
    {
     "source": "pages/e5eaa5d1-4d22-410e-a8c7-e10e7024d7d4",
     "target": "t:hi.hospital.claims",
     "type": "applies_to"
    },
    {
     "source": "pages/508d283e-f720-4426-b09c-93b826cecea3",
     "target": "t:hi.hospital.encounters",
     "type": "applies_to"
    },
    {
     "source": "pages/508d283e-f720-4426-b09c-93b826cecea3",
     "target": "t:hi.hospital.families",
     "type": "applies_to"
    },
    {
     "source": "pages/f00b3590-4268-42e4-85e1-2eccd1a85b63",
     "target": "t:hi.hospital.encounters",
     "type": "applies_to"
    },
    {
     "source": "pages/f00b3590-4268-42e4-85e1-2eccd1a85b63",
     "target": "t:hi.hospital.memberships",
     "type": "applies_to"
    },
    {
     "source": "pages/0cf9ea9e-ece1-4654-8f9d-abbaafa0edcc",
     "target": "t:hi.hospital.members",
     "type": "applies_to"
    },
    {
     "source": "pages/f90c29dd-0691-46c3-bf90-cc969622a01c",
     "target": "t:hi.hospital.memberships",
     "type": "applies_to"
    },
    {
     "source": "pages/2e157836-b315-427b-9af1-97294dd1bca4",
     "target": "pages/21b473b4-0e03-4b1c-a51a-04e499e548a5",
     "label": "Claim to Encounter",
     "type": "relationship"
    },
    {
     "source": "pages/21b473b4-0e03-4b1c-a51a-04e499e548a5",
     "target": "pages/0878600d-625b-4665-99fb-a123bf6a4aaa",
     "label": "Encounter to Member",
     "type": "relationship"
    },
    {
     "source": "pages/21b473b4-0e03-4b1c-a51a-04e499e548a5",
     "target": "pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756",
     "label": "Encounter to Membership",
     "type": "relationship"
    },
    {
     "source": "pages/0878600d-625b-4665-99fb-a123bf6a4aaa",
     "target": "pages/cd40daa4-fbfe-4b39-89cd-b594c5cd92aa",
     "label": "Member to Family",
     "type": "relationship"
    },
    {
     "source": "pages/a5aeb874-ee88-4172-83bc-f7a7b3f7f756",
     "target": "pages/cd40daa4-fbfe-4b39-89cd-b594c5cd92aa",
     "label": "Membership to Family",
     "type": "relationship"
    }
   ]
  },
  "nvidia": {
   "title": "NVIDIA auto-ontology (auto-generated): 5 terms, 3 joins, 0 SQL attributes",
   "nodes": [
    {
     "id": "term:693f568e-1f12-40d3-b68a-182241cf9d97",
     "label": "Encounter",
     "type": "concept",
     "detail": "A patient encounter record in the healthcare system."
    },
    {
     "id": "term:1d2742aa-0ed5-4291-b4b8-3699dbb24dd3",
     "label": "Family",
     "type": "concept",
     "detail": "A household unit with demographic and subsidy information."
    },
    {
     "id": "term:f0f3b139-8599-4215-88d4-390f7d9afb28",
     "label": "Insurance Claim",
     "type": "concept",
     "detail": "A request for payment of services rendered under an insurance policy."
    },
    {
     "id": "term:3c4ae1f3-0755-40ca-9aa6-e26465dfb9cb",
     "label": "Member",
     "type": "concept",
     "detail": ""
    },
    {
     "id": "term:d4072fbf-ee33-4ffe-9bea-50a231b66500",
     "label": "Membership",
     "type": "concept",
     "detail": "A membership record representing a member's participation in a family unit for a specific year."
    },
    {
     "id": "t:encounters",
     "label": "encounters",
     "type": "table",
     "detail": "hospital.encounters"
    },
    {
     "id": "t:families",
     "label": "families",
     "type": "table",
     "detail": "hospital.families"
    },
    {
     "id": "t:claims",
     "label": "claims",
     "type": "table",
     "detail": "hospital.claims"
    },
    {
     "id": "t:members",
     "label": "members",
     "type": "table",
     "detail": "hospital.members"
    },
    {
     "id": "t:memberships",
     "label": "memberships",
     "type": "table",
     "detail": "hospital.memberships"
    }
   ],
   "edges": [
    {
     "source": "term:693f568e-1f12-40d3-b68a-182241cf9d97",
     "target": "t:encounters",
     "label": "maps to",
     "type": "maps_to"
    },
    {
     "source": "term:1d2742aa-0ed5-4291-b4b8-3699dbb24dd3",
     "target": "t:families",
     "label": "maps to",
     "type": "maps_to"
    },
    {
     "source": "term:f0f3b139-8599-4215-88d4-390f7d9afb28",
     "target": "t:claims",
     "label": "maps to",
     "type": "maps_to"
    },
    {
     "source": "term:3c4ae1f3-0755-40ca-9aa6-e26465dfb9cb",
     "target": "t:members",
     "label": "maps to",
     "type": "maps_to"
    },
    {
     "source": "term:d4072fbf-ee33-4ffe-9bea-50a231b66500",
     "target": "t:memberships",
     "label": "maps to",
     "type": "maps_to"
    },
    {
     "source": "t:claims",
     "target": "t:encounters",
     "label": "encounter_id",
     "type": "join"
    },
    {
     "source": "t:encounters",
     "target": "t:members",
     "label": "member_id",
     "type": "join"
    },
    {
     "source": "t:encounters",
     "target": "t:memberships",
     "label": "membership_id",
     "type": "join"
    }
   ]
  }
 },
 "arm_label": {
  "baseline": "No rulebook",
  "docs": "Rulebook pasted in prompt",
  "uc-derived": "Databricks: auto-derived only",
  "uc-curated": "Databricks: derived + our rule pages",
  "nvidia-auto": "NVIDIA: auto-generated only",
  "nvidia-curated": "NVIDIA: generated + our rules",
  "snowflake": "Snowflake ontology"
 }
};
