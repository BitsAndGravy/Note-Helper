/* || Dictionaries and constants */
const stateClientList = [ // for use with createStateSelectOptions()
    '', // Blank in case someone does not want state pre-filled
    //'AK',   // Alaska
    'AL',   // Alabama
    //'AR',   // Arkansas
    'AZ',   // Arizona
    //'CA',   // California
    //'CO',   // Colorado
    //'CT',   // Connecticut
    //'DC',   // Washington, DC
    //'DE',   // Delaware
    'FL',   // Florida
    'GA',   // Georgia
    //'HI',   // Hawaii
    'IA',   // Iowa
    //'ID',   // Idaho
    'IL',   // Illinois
    //'IN',   // Indiana
    'KS',   // Kansas
    //'KY',   // Kentucky
    //'LA',   // Louisiana
    //'MA',   // Massachusetts
    //'MD',   // Maryland
    //'ME',   // Maine
    'MI',   // Michigan
    //'MN',   // Minnesota
    'MO',   // Missouri
    'MS',   // Mississippi
    //'MT',   // Montana
    'NC',   // North Carolina
    //'ND',   // North Dakota
    'NE',   // Nebraska
    //'NH',   // New Hampshire
    'NJ',   // New Jersey
    //'NM',   // New Mexico
    //'NV',   // Nevada
    'NY',   // New York
    'OH',   // Ohio
    'OK',   // Oklahoma
    //'OR',   // Oregon
    'PA',   // Pennsylvania
    //'RI',   // Rhode Island
    'SC',   // South Carolina
    //'SD',   // South Dakota
    'TN',   // Tennessee
    'TX',   // Texas
    //'UT',   // Utah
    'VA',   // Virginia
    //'WA',   // Washington
    //'WI',   // Wisconson
    //'WV',   // West Virginia
    //'WY',   // Wyoming
]

const stateNameList = [
    ['', ''],
    ['AZ', 'Arizona'], 
    ['FL', 'Florida'],
    ['GA', 'Georgia'],
    ['IA', 'Iowa'],
    ['IL', 'Illinois'],
    ['KS', 'Kansas'],
    ['MI', 'Michigan'],
    ['MO', 'Missouri'],
    ['MS', 'Mississippi'],
    ['NC', 'North Carolina'],
    ['NE', 'Nebraska'],
    ['NJ', 'New Jersey'],
    ['NY', 'New York'],
    ['OH', 'Ohio'],
    ['OK', 'Oklahoma'],
    ['PA', 'Pennsylvania'],
    ['SC', 'South Carolina'],
    ['TN', 'Tennessee'],
    ['TX', 'Texas'],
    ['VA', 'Virginia'],
]

const fullDiagnosisList = [
    'abnormal blood chemistry',
    'acne',
    'actinic keratosis',
    'acute upper respiratory infection',
    'acute vaginitis',
    'alopecia areata',
    'anemia',
    'ankylosing spondylitis',
    'arthropathic psoriasis',
    'aspergillosis', 

    'bacterial intestinal infection',
    "Barrett's esophagus",
    'binge eating disorder',
    'blastomycosis', 
    'blepharitis',
    'borderline personality disorder',

    'candidiasis',
    'chronic rhinitis',
    'coccidioidomycosis',
    'colonoscopy',
    'constipation',

    'depression',
    'dermatophytosis',
    'diabetes',
    'diarrhea',
    'drug-induced',
    'drug-induced subacute dyskinesia',
    'dysphagia',

    'enterobiasis',
    'eosinophilic asthma',
    'epigastric pain',
    'erosive esophagitis',
    'esophageal candidiasis',
    'esophagitis',
    'essential hypertension',

    'fatigue',
    'fatigue related to multiple sclerosis',
    'fatty liver',
    'focal seizures',

    'gastritis',
    'gender identity disorder',
    'gestational diabetes',

    'headache',
    'hemorrhoids',
    'hepatic encephalopathy',
    'hepatic fibrosis',
    'heterozygous familial hypercholesterolemia [HeFH]',
    'histoplasmosis',
    'homozygous familial hypercholesterolemia [HoFH]',
    'human immunodeficiency virus disease',
    'hyperglyceridemia',
    'hyperhidrosis',
    'hypopituitarism',
    'hypersomnia',
    'hypertension',
    'hyperuricemia',
    'hypoactive sexual desire disorder',
    'hypoglycemia',

    'idiopathic hypersomnia',
    'idiopathic urticaria',
    'inflammatory polyarthropathy',
    'intestinal methanogen overgrowth (IMO)',
    'irritable bowel disease',
    'irritable bowel syndrome',
    'irritable bowel syndrome-constipation',
    'irritant contact dermatitis',

    'juvenile rheumatoid polyarthritis',

    'localization-related (focal) (partial) epilepsy',

    'male hypogonadism',
    'mast cell activation',
    'melanin hyperpigmentation',
    'migraine',
    'mild intermittent asthma',
    'mild persistent asthma',
    'moderate intermittent asthma',
    'moderate persistent asthma',
    'muscle spasm',
    'myocardial infarction',

    'narcolepsy',
    'nasal polyp',
    'necrotizing fasciitis',
    'neoplasm-related pain',
    'neuralgia',
    'neuropathic pain',

    'obstructive sleep apnea',
    'onychomycosis',
    'oropharyngeal candidiasis',
    'OSA and obesity',
    'osteoarthritis',

    'paranoid schizophrenia',
    'paresthesia of skin',
    "Parkinson's disease",
    'PCOS',
    'psychophysiologic insomnia',
    'polycystic ovarian syndrome',
    'polyp of nasal cavity',
    'polyphagia',
    'post-inflammatory hyperpigmentation',
    'postmenopausal atrophic vaginitis',
    'prediabetes',
    'premenstrual dysphoric disorder',
    'psoriasis vulgaris',
    'pulmonary embolism',
    'pure hypercholesterolemia',

    'radiculopathy',
    'relapsing-remitting multiple sclerosis',
    'restless legs syndrome',
    'rhinophyma',
    'rhinitis',

    'schizoaffective disorder',
    'schizoaffective disorder, bipolar type',
    'schizoaffective disorder, depressive type',
    'seborrheic dermatitis',
    'secondary progressive multiple sclerosis',
    'severe persistent asthma',
    'sexual dysfunction',
    'shift work sleep disorder',
    'Sjogren syndrome',
    'spondylosis',

    'T2DM and obesity',
    'tinea capitis',
    'tinea corporis',
    'tinea pedis',
    'tinea unguium',
    'tinea versicolor',
    'transsexualism',

    'ulcerative colitis',
    'unspecified dermatitis',
    'urge incontinence',
    'urinary incontinence',
    'urinary tract infection',
    
    'vitamin D deficiency',
    'vitiligo',
]

const mdSpecialtyList = [
    'anesthesia',
    'behavioral health',
    'cardiology',
    'critical care',
    'dermatology',
    'emergency medicine',
    'endocrinology',
    'ENT',
    'family medicine',
    'gastroenterology',
    'hematology',
    'hospice/palliative',
    'ICU',
    'infectious diseases',
    'internal medicine',
    'nephrology',
    'neurology',
    'OB/GYN',
    'oncology',
    'ophthalmology',
    'ortho',
    'pain',
    'pediatrics',
    'pharmacy',
    'post-acute',
    'pulmonology',
    'rheumatology',
    'sleep medicine',
    'surgery',
    'urology',
    'wound care',
]

function createStateSelectOptions () {
    stateAbbreviationOptions();
    stateNames();  // State list for appeals denial language builder
}

function stateAbbreviationOptions() {
    // Create list of states
    for(i = 0; i < stateClientList.length; i++) {
        // Primary state list
            // Create option, assign attributes.
            let option = document.createElement('option');
            option.value = stateClientList[i];
            option.innerHTML = stateClientList[i];
            option.id = stateClientList[i];
                
            // Add option to state select element.
            let destination = document.getElementById('state');
            destination.appendChild(option);
    };

    let selectedState = localStorage.getItem('selectedState');
    let stateSelect = document.getElementById('state');

    // Use state selected in settings, otherwise use FL as default.
    if (selectedState) {
        stateSelect.options[selectedState].selected = true;
    } else {
        stateSelect.options['FL'].selected = true;
    }
}

function stateNames() {       
    for(i = 0; i < stateNameList.length; i++) {
            // Create option, assign attributes.
            let optionA = document.createElement('option');
            optionA.value = stateNameList[i][1];
            optionA.innerHTML = stateNameList[i][1];
            optionA.id = stateNameList[i][1];
                
            // Add option to state select element.
            let destinationA = document.getElementById('BEstate');
            destinationA.appendChild(optionA);  
    };

    // Sort alphabetically
    let stateNames = document.getElementById('BEstate');

            // 1. Convert to array
            let options = Array.from(stateNames.options);

            // 2. Sort alphabetically
            options.sort((a, b) => a.text.localeCompare(b.text));

            // 3. Re-append the sorted options
            options.forEach(option => stateNames.appendChild(option));

    // Copy state name from initial input
    let copyState = document.getElementById('BEstate');
    let stateName = getStateName()
    copyState.options[stateName].selected = true;
}

var notePreviewText = '';

/* || Buttons */
/* ||| Save button */
function saveButton() { // After clicking the Save button
    checkForm();
}

function checkForm() { // Used for the Save button. checks if age input is filled out. If so, proceed to process results and save.
    let form = document.getElementById('mainForm');
    let alertMessage = '';
    let char = document.getElementById('characterCount');
    let requireAge = localStorage.getItem('requireAge');

    // Adding alerts
        // Alert 1. If age is required, check if it is blank.
        if (requireAge == 'yes') {
            alertMessage += form.age.value ? '' : 'Age field is blank. ';
        }

        // Alert 2. Check character limit
        alertMessage += char.classList.contains('characterLimitRed') ? 'Over character limit of 2,000. ' : '';

        // Alert 3. Check that a reject code is selected (i.e. prevent selecting 'None' amd 76 is unchecked)
        if ((form.rejectCode.value === '') && (!form.rejectQL.checked)) {
            alertMessage += 'Please select a reject code (70/75/608 and/or 76).'
        }

        // Alert 4. Check if NMI and BE are both checked (i.e. if setting checked for Show Outcome)
        if(form.outcomeNMI.checked && form.outcomeBE.checked) {
            alertMessage += 'Both outcome denial options selected. Please choose either NMI or BE, or deselect them both.'
        }

    let alert = document.getElementById('alert');
    let alertText = document.getElementById('alert-text');

    // If there is an alert, show it
    if (alertMessage !== '') {
        alertText.innerText = alertMessage;
        alert.classList.remove('display-none');
        alert.classList.add('shake');   
    } else {
    // Otherwise, save the note
        alert.classList.add('display-none');
        preSaveFunctions();
        saveNote();
    }
}

    // Activates on input from certain fields, shows preview but does not save to clipboard.
    function preSaveFunctions() {    
        noteBuilder();
        showNotePreview(); 
        characterCount();
    }

        function showNotePreview() {
            let notePreview = document.getElementById('notePreview');
            notePreview.innerText = notePreviewText;
        }

    function noteBuilder() {
        let form = document.getElementById('mainForm');

        // Appeal headings
        let textOutput = form.sendToIRO.checked ? '-- SEND TO IRO --\n\n' : '';
        textOutput += form.mdSpecialty.value ? `-- TO BE REVIEWED BY ${form.mdSpecialty.value} SPECIALTY --\n\n` : '';
        
        // SUMMARY heading
            textOutput += 'SUMMARY\n';

            // Urgent, expedited, state, source.
            textOutput += form.urgent.checked ? 'Urgent ' : '';
            textOutput += form.expedited.checked ? 'Expedited ' : '';
            textOutput += (form.state.value || '[state]') + ' ';
            textOutput += `${form.source.value || '[source]'}. `;

            // Drug, qty, diagnosis.
            textOutput += form.caseType.value || '[case type]';
            textOutput += ` for ${form.drug.value || '[drug name]'}`;
            let quantityClass = document.getElementById('quantityDiv').className;
            textOutput += form.quantity.value ? 
                (quantityClass !== 'hideContent' ? 
                    // If quantity filled and shown, show quantity
                    ` for #${form.quantity.value}`  

                    // If quantity filled but hidden, do not show quantity
                    : '')  
                                             
                // If quantity blank, do not show quantity
                : ''; 
            textOutput += ` for ${form.diagnosis.value || '[diagnosis]'}. `;

            // Reject codes. Qset response. 
            textOutput += form.rejectCode.value && form.rejectQL.checked ? 
                // Both checked
                `${form.rejectCode.value} and ${form.rejectQL.value}. ` : 
                // One selected
                form.rejectCode.value ?
                    // Only 70/75/608
                    `${form.rejectCode.value}. ` :
                    // Check if 76 checked
                    form.rejectQL.checked ? 
                        // Only 76
                        `${form.rejectQL.value}. ` :
                        // Nothing selected
                        '[no reject selected]. ';

            textOutput += `Qset ${form.qsetResult.value}.\n`
            
            // Gender, age, date joined.
            let gender = form.elements.gender.value;
            textOutput += gender || '';
            textOutput += form.age.value ? 
                (gender ? 
                    // If gender and age, "Gender age xx."
                    ` age ${form.age.value}. `  
                    // If age only, "Age xx."
                    : `Age ${form.age.value}.`  
                )
                : gender ? 
                    // If gender only, "Gender."
                    '. '    
                    // If none, blank.
                    : '';  

            textOutput += `Joined plan ${form.member.value || '[member date]'}.\n\n`;

        // HISTORY heading
        textOutput += 'HISTORY\n';
            textOutput += `Authorizations: ${form.information.value || 'None relevant'}\n`;
            textOutput += (form.claims.value ? 
                // Field not empty and
                (form.claims.value !== 'Paid claims in Snapshot for ' ? 
                    // Field was edited (value is not the default text)
                    `Claims: ${form.claims.value}\n`
                    // Field was not edited (value === default text)
                    : '') 
                // Field empty
                : 'Claims: None relevant\n');
            textOutput += form.noMedicalAuthorizations.checked ? `${form.noMedicalAuthorizations.value}\n\n` : '\n';

        // CLINICAL heading
        textOutput += 'CLINICAL\n';
            textOutput += form.noRecords.checked ? `${form.noRecords.value}\n` : '';
            textOutput += form.chart.checked ? `${form.chart.value}\n` : '';
            textOutput += (form.clinical.value ? `${form.clinical.value}\n\n` : '\n');

        // RECOMMENDATION heading
        textOutput += 'RECOMMENDATION';
        let outcomeSetting = localStorage.getItem('showOutcome');

        if(outcomeSetting === 'yes') {
            textOutput += `${form.outcomeRadio.value}`;
            if(form.outcomeDeny.checked) {
                textOutput += form.outcomeNMI.checked ? form.outcomeNMI.value : '';
                textOutput += form.outcomeBE.checked ? form.outcomeBE.value : '';
                textOutput += '\n';
            }
        } else {
            textOutput += '\n';
        }
        textOutput += form.conclusion.value;
        textOutput += form.falseQL.checked ? `\n\nNot a true QL; ${form.comment.value} #${form.properQuantity.value}` : '';

        // No MD specialty tag (optional for appeals)
        textOutput += form.noMDspecialty.checked ? '\n\nSpecialist review not required, pending for MD sign off.' : '';

        // Final output
        notePreviewText = textOutput;
    }

    // Copies note to clipboard and outputs preview at the bottom of the page.
    function saveNote() { 
        // saveText(); in favor of 
        copyText();
        addSavedNote('note');
    }

        // Copies text to clipboard.
        function copyText() { 
            navigator.clipboard.writeText(notePreviewText);
            animateText("textCopied");
        }

    // Shows character count. Changes color and opacity as max limit approached.
    function characterCount() {
        let text = notePreviewText;
        let char = document.getElementById('characterCount');

        // Shows character count
        char.innerText = text.length + "/2000";

        // Styles based on count length.
        if(text.length < 1700) {
            char.className = 'characterLimitGreen';

        } else if (text.length < 1850) {
            char.className = 'characterLimitYellow';

        } else if (text.length < 2001) {
            char.className = 'characterLimitOrange';

        } else if (text.length >= 2001) {
            char.className = 'characterLimitRed';
        }
    }


/* ||| Reset button */
function resetForm() { // After clicking the Reset button    
    document.getElementById('mainForm').reset();
    document.getElementById('appealForm').reset();
    document.getElementById('iroForm').reset();

    outcomeValidation(); // enable NMI and BE as Deny will be selected.
    calculateIROdueDate(); // Reset hint text for IRO due date builder
    resetCalendar();
    resetThemeSelectSelection(); // Sets themeSelect to current theme (resets when form clears)
    buildIROnote(); // Reset preview text
    iroClinicalCharacterCountCheck(); // Resets character count for IRO clinical summary
    iroTotalCharacterCountCheck(''); // Resets character count for IRO note
    hideAlert();
    resetStateOptionSelected();
    preSaveFunctions();
    resetAlts(); // Hides alternative diagnosis box, clear suggestions
    resetTextareaSize(); // Resets textarea if manually adjusted
    hideExtras(); // Hides quantity (per settings), false QL, iroNote etc.
    checkState(); // If default state has a comment, show comment
    animateText('resetForm');
    gotoFirstField();
    resetTimer();
}

    // Sets themeSelect to current theme (resets when form clears)
    function resetThemeSelectSelection() {
        let theme = localStorage.getItem('theme');
        let themeSelectElement = document.getElementById('themeSelect');
        themeSelectElement.value = theme;
    }

    // Hides error message if requirements not met after clicking save button (i.e. age or character limit)
    function hideAlert() {
        document.getElementById('alert').classList.add('display-none');
    }

    // Use state selected in settings, otherwise reset to FL as default.
    function resetStateOptionSelected() {
        let selectedState = localStorage.getItem('selectedState');
        let stateSelect = document.getElementById('state');

        if (selectedState) {
            stateSelect.options[selectedState].selected = true;
        } else {
            stateSelect.options['FL'].selected = true;
        }
    }

    // Hide alternative fields i.e. for now just diagnosis.
    function resetAlts() {
        let altDiagButton = document.getElementById('alternativeDiagnosisButton');
        hideContent('alternativeDiagnosisButton')        
        altDiagButton.tabIndex = -1;

        let diagSuggest = document.getElementById('diagnosisSuggestion');
        diagSuggest.innerText = '';

        let drugSuggest = document.getElementById('drugSuggestion');
        drugSuggest.innerText = '';
    }

    // If textarea was manually adjusted, return it to default size.
    function resetTextareaSize() {
        let txtarea = [
            'information',
            'claims',
            'clinical',
            'conclusion'
        ]

        for(i = 0; i < txtarea.length; i++) {
            let adjust = document.getElementById(txtarea[i]).style;
            adjust.height = 'unset';
            adjust.width = '';
        }
    }

    // Hide features that are hidden by default or by settings.
    function hideExtras() {
        // Running these functions effectively hides and makes tabIndex -1, as they are not selected anymore
        showQuantity();
        caseTypeSelection();
        iroChecked();
    }

        // Shows if falseQL selected, default hidden.
        function showProperQuantity() { // Also triggered by changing properQuantity

            let form = document.getElementById('mainForm');
            let QTcomment = document.getElementById('showProperQuantity');
            
            if(form.properQuantity.value) {
                QTcomment.innerText = `#${form.properQuantity.value}.`;
            } else {
                QTcomment.innerText = '';
            }
        }

    function gotoFirstField() {
        document.getElementById('drug').focus();
    }

/* || Animations */
/* ||| Animate text when button clicked */
function animateText(spanToAnimate) { // Text briefly displays message in the <span>. Activates after clicking a button.
    let text = document.getElementById(spanToAnimate);
    text.classList.remove("hideEnd");
    setTimeout(function() {
        text.classList.add("revealText");
        setTimeout(function() {
            text.classList.remove("revealText");
            setTimeout(function() {
                text.classList.add("hideEnd");
            }, 1000);
        }, 2000);
    });
}

/* || Input responses */
// Triggers when drug name changed. Checks if the drug name is in the database, returns diagnosis and qty/days.
function getQuantity() { 
    startTimer();

    // Erase color if previously a specialty drug.
    document.getElementById('drug').style.borderColor = ''; 

    let drugName = document.getElementById('drug').value;
    let form = document.getElementById('mainForm');

    for(i = 0; i < drugDatabase.length; i++) { // iterate through all drugs in the database
        if(drugDatabase[i].drug.toLowerCase() == drugName.toLowerCase()) { // If drug found in database, then:
            
            // If a specialty drug, highlight in red.
            if(drugDatabase[i].specialty) { 
                form.drug.style.borderColor = 'red';
            } 

            // Prefill the diagnosis field. 
            form.diagnosis.value = drugDatabase[i].diagnosis;
            
            // Suggest alternative diagnosis
            let altDiag = drugDatabase[i].altDiagnosis;
            let altDiagSpan = document.getElementById('alternativeDiagnosisButton');
            
                // If there is an alt diagnosis, show button with diagnosis.
                if(drugDatabase[i].altDiagnosis) {
                    altDiagSpan.innerText = altDiag;
                    altDiagSpan.tabIndex = 0;
                    showContent('alternativeDiagnosisButton');

                // If no alt diagnosis, hide button and delete text.
                } else {

                    setTimeout(function() {
                        altDiagSpan.innerText = '';
                    }, 1100)

                    hideContent('alternativeDiagnosisButton');
                    altDiagSpan.tabIndex = -1;
                };

            // If non-formulary, 1-select the checkbox for 70, 2-unselect the checkbox for 75.
            if(drugDatabase[i].formulary == false) {
                form.rejectCode.value = '70-Non-formulary';
 
            } else {
                form.rejectCode.value = '75-Standard PA';
            }      

            // If quantity limit, select checkbox for 76, unselect checkbox for 75. i.e. for QL-only drugs like temazepam.
            if(drugDatabase[i].quantityLimitCriteria) {    
                form.rejectCode.value = '';
                form.rejectQL.checked = true;
  
            } else {
                form.rejectQL.checked = false;
            }         
            break;
        }
        form.rejectCode.value = '75-Standard PA';
        form.rejectQL.checked = false;
    }
    showQuantity();
    preSaveFunctions();
    checkAutoselectAppeals();
}

function checkAlwaysShowQuantitySetting() {
    if(alwaysShowQuantity == 'no') {
        
        showContent('quantityDiv');
        
        // Input index was -1 (skip), now as 0 let computer handle (should act normal).
        document.getElementById('quantity').tabIndex = 0; 
        document.getElementById('falseQL').tabIndex = 0;
    }
}

    // Check setting for auto-select appeals. If checked, check option for appeal.
    function checkAutoselectAppeals() {
        let auto = localStorage.getItem('autoselectAppeal');
        let app = document.getElementById('caseType');

        if (auto === 'yes') {
            app.value = 'First-level appeal';
            caseTypeSelection();
        }
    }

// Triggered when state is changed.
function checkState() {
    checkRegulations();
    checkNFStates();
    appealBuilderUpdate(); // For appeals denial language builder
}

    const stateRegulations = [
        IL = {
            name: 'IL',
            fullName: 'Illinois',
            durationException: true,
            stepTherapyException: true,
            cocTemporaryApproval: '3 months',
        }, 
        MS = {
            name: 'MS',
            fullName: 'Mississippi',
            durationException: false,
            stepTherapyException: true,
            cocTemporaryApproval: '3 months',
        }, 
        NE = {
            name: 'NE',
            fullName: 'Nebraska',
            durationException: false,
            stepTherapyException: false,
            cocTemporaryApproval: '60 days',
        }, 
        NJ = {
            name: 'NJ',
            fullName: 'New Jersey',
            durationException: true,
            stepTherapyException: false,
            cocTemporaryApproval: '60 days',
        }, 
        NY = {
            name: 'NY',
            fullName: 'New York',
            durationException: false,
            stepTherapyException: true,
            cocTemporaryApproval: false,
        }, 
        OK = {
            name: 'OK',
            fullName: 'Oklahoma',
            durationException: true,
            stepTherapyException: false,
            cocTemporaryApproval: '60 days',
        }, 
        TN = {
            name: 'TN',
            fullName: 'Tennessee',
            durationException: false,
            stepTherapyException: false,
            cocTemporaryApproval: '3 months',
        }, 
        TX = {
            name: 'TX',
            fullName: 'Texas',
            durationException: true,
            stepTherapyException: false,
            cocTemporaryApproval: false,
        }, 
        VA = {
            name: 'VA',
            fullName: 'Virginia',
            durationException: false,
            stepTherapyException: false,
            cocTemporaryApproval: '90 days',
        }, 
    ]

    // Check for state regulations, add a reminder note at bottom of page.
    function checkRegulations() {
        let state = document.getElementById('state');
        let note = document.getElementById('stateNote');

        for(i = 0; i < stateRegulations.length; i++) {
            let stateReg = stateRegulations[i];
            // If state is in the list: Build comment, show on page.
            if(stateReg.name == state.value) {

                let regNote =  `Note that for ${stateReg.fullName} (${state.value}):`;
                regNote += stateReg.durationException ? '\n - Authorization duration exception may apply.' : '';
                regNote += stateReg.stepTherapyException ? '\n - Step therapy exception may apply.' : '';
                regNote += stateReg.cocTemporaryApproval ? '\n - Continuation of therapy temporary approval for ' + stateReg.cocTemporaryApproval + '. ' : '';

                note.innerText = regNote;

                // Add class so it expands/animates
                showContent('stateNote');

                // Stop for loop, otherwise it will continue and use the else statement below.
                break; 
            } else { 
                // If state is not in the list, keep the div hidden.
                hideContent('stateNote');
            }
        }
    }

    // If 70 and IL or NY selected, add note to conclusion.
    function checkNFStates() { 
        let form = document.getElementById('mainForm');
        let state = document.getElementById('state');
        let conc = document.getElementById('conclusion');
        
        if(form.rejectCode.value === '70-Non-formulary' && (state.value == 'NY' || state.value == 'IL')) {
            if(state.value == 'NY') {
                conc.value = 'NY - require T/F with no more than two alternatives. \n' + conc.value;
            }
            if(state.value == 'IL') {
                conc.value = 'IL - require T/F with no more than one alternative. \n' + conc.value;
            }    
        } else {
            // Delete the sentence if it's the first thing in the textarea, since it's no longer applicable.
            if(conc.value.slice(0,12) == 'NY - require') {
                conc.value = conc.value.slice(54);
            }
            if(conc.value.slice(0,12) == 'IL - require') {
                conc.value = conc.value.slice(53);
            } 
        }
    }


// Triggers when either 'No drug claims' or 'Records not sent' are checked.
function clearTextarea(
    checkID, // The checkbox in question
    elementID, // The respective textarea we want to clear
    phrase // Default value of the textarea (elementID).
) {
    let check = document.getElementById(checkID);
    let element = document.getElementById(elementID);

    if (check.checked) {
        if (element.value === phrase) { // If the related field contains default text, delete it
            element.value = "";
        }
    }
}

// Triggers when 'falseQL' is checked. Shows inputs for proper quantity and comment.
function showQL() {
    let check = document.getElementById('falseQL');
    let qt = document.getElementById('properQuantity');
    let comment = document.getElementById('comment');

    // If False QL checked, show additional options.
    if (check.checked) {
        showContent('properQuantityDiv');
        qt.tabIndex = 0;

        showContent('commentDiv');
        comment.tabIndex = 0;
    } 
    else {
    // else hide options
        hideContent('properQuantityDiv');
        qt.tabIndex = -1;

        hideContent('commentDiv');
        comment.tabIndex = -1;
    }
    // show the value for proper quantity (at the bottom). Effectively clears the value after Reset is clicked.
    showProperQuantity();
}




// When 70 or 76 is selected.
// Note that there are three sections related to quantity.
    // quantityDiv
        // Contains quantity textbox and False QL checkbox.
        // Settings allow to be always shown or only shown for non-75-Standard PA cases.
        // Selecting False QL opens properQuantityDiv and commentDiv.
    // properQuantityDiv which contains True QL textbox.
    // commentDiv which contains the context for true QL (approve as vs reviewed for).
function showQuantity() {
    checkNFStates();
    appealBuilderUpdate();

    // Check saved settings
    let alwaysShowQuantity = localStorage.getItem('alwaysShowQuantity'); 

    // If 'always show quantity' is not selected in settings, handle showing/hiding quantityDiv
    if(alwaysShowQuantity == 'no') {    
        let form = document.getElementById('mainForm');
        
        // If 76 and/or 70 is selected:
        if(form.rejectQL.checked || form.rejectCode.value === '70-Non-formulary') {
            // Add class to make it visible, remove class that hides it
            showContent('quantityDiv');

            // Adjust tabIndex so you can tab to the input
            document.getElementById('quantity').tabIndex = 0;
            document.getElementById('falseQL').tabIndex = 0;

        } else { 
            // If neither 70 nor 76 are selected:
            hideContent('quantityDiv');

            // Skip the input when tabbing because it's hidden now
            document.getElementById('quantity').tabIndex = -1;
            document.getElementById('falseQL').tabIndex = -1;
            
            // Since qty and falseQL are hidden, uncheck the box
            document.getElementById('falseQL').checked = false;
        }
    } 
    // If False QL not selected, show/hide properQuantityDiv and commentDiv as appropriate
    showQL();    
}


    // When Calendar button or reset button clicked, show date table with today's date (help determine eligibility for reopening, appeal, etc). Not sure how to make it work with showDates.
    function processDates() {
        // Today's date
        let todayDate = new Date();
        let todayDateClean = formatDateClean(todayDate);

        // Reopening dates
            // start date
            let reopeningStart = formatDateClean(todayDate.subtractBusinessDays(7));
            document.getElementById('reopening-start-date').innerText = reopeningStart;

            // end date
            document.getElementById('reopening-end-date').innerText = todayDateClean;

        // Appeal 60 dates
            // start date
            let appeal60start = formatDateClean(todayDate.subtractDays(60));
            document.getElementById('appeal-60-start-date').innerText = appeal60start;

            // end date
            document.getElementById('appeal-60-end-date').innerText = todayDateClean;

        // Appeal 180 dates
            // start date
            let appeal180start = formatDateClean(todayDate.subtractDays(180));
            document.getElementById('appeal-180-start-date').innerText = appeal180start;

            // end date
            document.getElementById('appeal-180-end-date').innerText = todayDateClean;
    }

    // When date on calendar selected, recalculate days.
    function showDates(calendarDate) {
        
        // Selected day
        let selectedDate = new Date(calendarDate);
        let selectedDateClean = formatDateClean(selectedDate);

        let startDate = document.getElementById('startDate');

        // Start date selected 
        if(!startDate.checked) {
            // Reopening dates
                // start date
                document.getElementById('reopening-start-date').innerText = selectedDateClean;

                // end date
                let reopeningEnd = formatDateClean(selectedDate.addBusinessDays(7));
                document.getElementById('reopening-end-date').innerText = reopeningEnd;

            // Appeal 60 dates
                // start date
                document.getElementById('appeal-60-start-date').innerText = selectedDateClean;

                // end date
                let appeal60end = formatDateClean(selectedDate.addDays(60));
                document.getElementById('appeal-60-end-date').innerText = appeal60end;

            // Appeal 180 dates
                // start date
                document.getElementById('appeal-180-start-date').innerText = selectedDateClean;

                // end date
                let appeal180end = formatDateClean(selectedDate.addDays(180));
                document.getElementById('appeal-180-end-date').innerText = appeal180end;

        // End date selected
        } else {
            // Reopening dates
                // start date
                let reopeningStart = formatDateClean(selectedDate.subtractBusinessDays(7));
                document.getElementById('reopening-start-date').innerText = reopeningStart;

                // end date
                document.getElementById('reopening-end-date').innerText = selectedDateClean;

            // Appeal 60 dates
                // start date
                let appeal60start = formatDateClean(selectedDate.subtractDays(60));
                document.getElementById('appeal-60-start-date').innerText = appeal60start;

                // end date
                document.getElementById('appeal-60-end-date').innerText = selectedDateClean;

            // Appeal 180 dates
                // start date
                let appeal180start = formatDateClean(selectedDate.subtractDays(180));
                document.getElementById('appeal-180-start-date').innerText = appeal180start;

                // end date
                document.getElementById('appeal-180-end-date').innerText = selectedDateClean;
        }
    }

    // Prefill IRO due date with 3 business days from today at 5pm EST.
    // Callled in iroChecked() for fillDate(3) as an auto-populate.
    function fillDate(days) {
        let todayDate = new Date();
        let iroDueDate = todayDate.addBusinessDays(days);
        let formattedIROdate = formatDateIRO(iroDueDate) + ' at 5 pm EST';

        let iroDateElement = document.getElementById('iroDueDate');
        iroDateElement.value = formattedIROdate;
    }

    // Format date for readability for case type determination
    function formatDateClean(date) {
        let today = new Date(date);
        let year = today.getFullYear();
        let month = String(today.getMonth() + 1).padStart(2, '0');
        let day = String(today.getDate()).padStart(2, '0');

        let hyphenDate = `${month}-${day}-${year}`;
        return hyphenDate;
    }

    function formatDateIRO(date) {
        return new Date(date).toLocaleDateString("en-US", {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric',
        });
    }

    // Add non-business days (not using?)
    Date.prototype.addDays = function(days) {
        let result = new Date(this.valueOf());
        result.setDate(result.getDate() + days);
        return result;
    }

    // Subtract non-business days (e.g. 60 days ago)
    Date.prototype.subtractDays = function(days) {
        let result = new Date(this.valueOf());
        result.setDate(result.getDate() - days);
        return result;
    }

    // Add business days (e.g. add three days for IRO report due)
    Date.prototype.addBusinessDays = function(days) {
        // Create a copy of the date to avoid mutating the original object
        let result = new Date(this.valueOf());
        let addedDays = 0;

        while (addedDays < days) {
            // Add exactly 1 day
            result.setDate(result.getDate() + 1);

            // If it's not Sunday (0) and not Saturday (6), count it as a business day
            if (result.getDay() !== 0 && result.getDay() !== 6) {
                addedDays++;
            }
        }
        return result;
    }

    // Subtract business days (i.e. for reopening window)
    Date.prototype.subtractBusinessDays = function(days) {
        // Create a copy of the date to avoid mutating the original object
        let result = new Date(this.valueOf());
        let subtractedDays = 0;

        while (subtractedDays < days) {
            // Add exactly 1 day
            result.setDate(result.getDate() - 1);

            // If it's not Sunday (0) and not Saturday (6), count it as a business day
            if (result.getDay() !== 0 && result.getDay() !== 6) {
                subtractedDays++;
            }
        }
        return result;
    }

function caseTypeSelection() {
    let caseType = document.getElementById('caseType').value;
    let info = document.getElementById('information');
    let clin = document.getElementById('clinical');
    let conc = document.getElementById('conclusion');
    let drugName = document.getElementById('drug').value;
    let drug = drugName.charAt(0).toUpperCase() + drugName.slice(1);

    if (caseType === 'Reauthorization') {
        if(info.value === '') {
            
            info.value = drug + ' approved ';
        };

        if(clin.value == 'Chart note dated ') {
            clin.value = "Per previous approval \n\n" + clin.value;
        }
    } else if (caseType === 'Reopening') {
        if(info.value === '') {
            info.value = drug + ' denied ';
        };

        if(conc.value == '') {
            conc.value = 'Previously \n\nOn reopening, ';
        };
    } 

    if (caseType === 'First-level appeal' || caseType === 'Second-level appeal') {
        appealBuilderUpdate();

        showContent('appealDenialAdditionalNotes');
        showContent('appealDenialInputsDiv');
        showOverflow('appealDenialAdditionalNotes');
        changeTabIndex(appealBuilderList, 0);

        if(info.value === '') {
            info.value = drug + ' denied ';
        };

        if(conc.value == '') {
            conc.value = 'Previously \n\nNo reopening or peer-to-peer. \n\nOn appeal, ';
        };

    } else {
        hideContent('appealDenialAdditionalNotes');
        hideContent('appealDenialInputsDiv');
        hideOverflow('appealDenialAdditionalNotes');

        document.getElementById('appealReasonText').tabIndex = -1; 
        changeTabIndex(appealBuilderList, -1);
    }
}


// When New Member checked. Uncertain if I want this left as adding to textbox (serves as good reminder) vs adding to buildNote() (takes up less space, works more consistently with less coding)
function addNewMember() {
    let conc = document.getElementById('conclusion');
    
    if(conc.value.slice(0,10) !== 'New member') {
        conc.value = 'New member. \n' + conc.value;
    } else {
        conc.value = conc.value.slice(13);
    };    
}

// When alternative diagnosis is clicked:
function changeDiagnosis() {
    let input = document.getElementById('diagnosis');
    let diagnosis = document.getElementById('alternativeDiagnosisButton');
    input.value = diagnosis.innerText;
    preSaveFunctions();
}

// When 'send to IRO' is checked:
function iroChecked() {
    iroInputList = [
        'typeOfRequest',        
        'specialtyRequested',  
        'tatDueDate',
        'calculateIRObutton',
        'iroDueDate',          
        'iroClinicalSummary',   
        'iroQuestions',         
        'iroCopyButton',  
    ]

    let check = document.getElementById('sendToIRO');

    // If 'send to iro' checked, show inputs for IRO and do some calculations. 
    if (check.checked) {
        // Show IRO divs
        showContent('iroNoteDiv');
        showOverflow('iroNoteDiv');
        changeTabIndex(iroInputList, 0);

        // If IRO-MD specialty blank, prefill it with MD specialty from above field
        let mdPaste = document.getElementById('specialtyRequested'); // Also A5
        if (mdPaste.value == '') {
            let mdCopy = document.getElementById('mdSpecialty').value;
            let mdCopyCapitalized = mdCopy.charAt(0).toUpperCase() + mdCopy.slice(1); 
            mdPaste.value = mdCopyCapitalized;
        }      
        
    } else {
        // Hide IRO divs
        hideContent('iroNoteDiv');
        hideOverflow('iroNoteDiv');
        changeTabIndex(iroInputList, -1);
    }
}

// List of holidays
const oscarHolidays = [
    // 2026
    ['10-13-2026', "Jonathan's Birthday"],
    ['12-25-2026', 'Christmas Day'],

    // 2027 [needs verified]
    ['01-01-2027', "New Year's Day"],
    ['01-18-2027', "Martin Luther King, Jr Day (working holiday)"],
    ['05-31-2027', "Memorial Day"],
    ['06-19-2027', "Juneteenth (working holiday)"],
    ['07-04-2027', "Independence Day"],
    ['09-06-2027', "Labor Day"],
    ['11-25-2027', "Thanksgiving Day"],
    ['12-25-2027', 'Christmas Day'],

    // 2028
    ['2028-01-01', "New Year's Day"]
]


function calculateIROdueDate() {
    // Calculate IRO due date
        let tat = new Date(document.getElementById('tatDueDate').value);

        let today = new Date();
        let threeBusinessDays = today.addBusinessDays(3);

        let iro = document.getElementById('iroDueDate');
        let iroSpan = document.getElementById('iroSubmissionType');
        let iroDue = new Date(tat);

        // Condition 1: More than 3 business days remaining
        // Remove time from TAT (i.e. date only)
        let tatDate = new Date(tat);
        tatDate.setHours(0, 0, 0, 0);

        // Get three business days out (date only)
        let threeBusinessDaysDateOnly = new Date(threeBusinessDays);
        threeBusinessDaysDateOnly.setHours(0, 0, 0, 0);

        if (tatDate > threeBusinessDaysDateOnly) {
            iroSpan.innerText = 'More than three business days remaining:\n' + 'One business day in advance of the actual due date.\n' + 'Leave in IRO queue.';
            iroDue = tat.subtractBusinessDays(1);

            // If due on a weekend, give an extra day to review
            if(tat.getDay() == 0 || tat.getDay() == 6) {
                iroDue = iroDue.subtractBusinessDays(1);
            }
            let formattedIROdate = formatDateIRO(iroDue) + ' at 5 pm EST';
            iro.value = formattedIROdate;

            
        // Condition 2: More than 48 hours, 3 or fewer business days
        } else if(between48hoursAnd3days(tat, threeBusinessDays, today)) {
            iroSpan.innerText = 'Between 48 hours and 3 business days remaining:\n' + 'Twenty-four hours in advance of the actual due date\n' + 'Leave in IRO queue.';

            
            // If TAT is a Monday, make IRO due on Friday (instead of Sunday), else due 24 hours prior
            if(tat.getDay() == 1) {
                iroDue.setHours(tat.getHours() - 72);
            } else {
                iroDue.setHours(tat.getHours() - 24);
            }

            // Format for sending to IRO
            let formattedIROdue = new Date(iroDue).toLocaleDateString("en-US", {
                month: '2-digit',
                day: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true, // Set to false for 24-hour format
                timeZoneName: 'short'
            });

            iro.value = formattedIROdue;
            

        // Condition 3: Less than 48 hours remaining
        } else if(tat > today) {
            iroSpan.innerText = 'Less than 48 hours remaining:\n' + 'Three business days from today\n' + 'Escalate from IRO Sign-Off to MD Queue.';
            iroDue = today.addBusinessDays(3);

            let formattedIROdate = formatDateIRO(iroDue) + ' at 5 pm EST';
            iro.value = formattedIROdate;

        // Condition 4: Elapsed cases
        } else if(tat < today) {
            iroSpan.innerText = 'Elapsed:\n' + '24 hours from now\n' + 'Leave in IRO queue.';

            if(today.getDay() == 5) {
                iroDue = iroDue.setHours(iroDue.getHours() + 96);
            } else if(today.getDay() == 6) {
                iroDue = iroDue.setHours(iroDue.getHours() + 72);
            } else if(today.getDay() == 0) {
                iroDue = iroDue.setHours(iroDue.getHours() + 48);
            } else {
                iroDue = iroDue.setHours(iroDue.getHours() + 24);
            }

            let formattedIROdue = new Date(iroDue).toLocaleDateString("en-US", {
                month: '2-digit',
                day: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true, // Set to false for 24-hour format
                timeZoneName: 'short'
            });

            iro.value = formattedIROdue;

        // Condition 5: Blank entry
        } else if(document.getElementById('tatDueDate').value === '') {
            iroSpan.innerText = 'Click "Get IRO due date" to see IRO Submission Type\n'
            iroSpan.innerText += 'Enter TAT date as MM-DD-YYYY, HH:MM'

        // All else: Invalid date
        } else {
            iroSpan.innerText = 'Error. Enter TAT date as MM-DD-YYYY, HH:MM'
        }
    
    // Upcoming holidays
    iroSpan.innerText += checkUpcomingHolidays();
}

function iroDueCalculator() {
    let today = new Date();
    let text = document.getElementById('iroTest');

    // TAT (turnaround time), when the case is due
    let tat = new Date(document.getElementById('tatDueDate').value);

    // 1. Case Elapsed.
    if (tat < today) {
        text.innerText = 'elapsed';
    } else {
        text.innerText = 'not elapsed';
    }

    // 2. Due within 48 hours.
    

    // Calculate 48 hours from now.
        // Hours are only counted on business days.
        // Return weekends and/or holidays if they occur.
        // Example: 
            // The case is due within 48 hours, calculated as 11-01-2026, due to the weekend. 
            // IRO due date is 3 business days from now, calculated as 11-4-2026, due to the weekend and Halloween.
            // Push to MD queue.
        // Break.

    // Calculate 3 business days from now.
        // If sooner, follow 48 hours to 3 business days
        // If after, follow 4 or more business days

}

    function between48hoursAnd3days(tat, threeDays, today) {
        // Condition 1: Check if TAT is on business day 3
        if(isSameDay(tat, threeDays)) {
            return true;

        // Condition 2: Check if more than 48 hours remain
        } else if(hoursApartExcludingWeekends(today, tat)) {
            return true;

        // Neither condition is true
        } else {
            return false;
        }    
    }

        function isSameDay(date1, date2) {
            return date1.getFullYear() === date2.getFullYear() &&
            date1.getMonth() === date2.getMonth() &&
            date1.getDate() === date2.getDate();
        }

        function hoursApartExcludingWeekends(date1, date2) {
            let d1 = new Date(date1);
            let d2 = new Date(date2);

            let totalMsWithoutWeekends = 0;
            let current = new Date(d1);

            while (current < d2) {
                const dayOfWeek = current.getDay(); // 0 = Sunday, 6 = Saturday
                
                // Find the end of the current day or the final target time
                const endOfDay = new Date(current);
                endOfDay.setHours(24, 0, 0, 0); // Sets to midnight of the next day
                const nextCheckpoint = endOfDay < d2 ? endOfDay : d2;

                // Only add time if it's a weekday (not Sunday and not Saturday)
                if (dayOfWeek !== 0 && dayOfWeek !== 6) {
                totalMsWithoutWeekends += (nextCheckpoint - current);
                }

                // Move the pointer forward
                current = nextCheckpoint;
            }

            // Convert total valid milliseconds to hours
            const hoursApart = totalMsWithoutWeekends / (1000 * 60 * 60);
            
            // Return true if the business time gap is strictly more than 48 hours
            return hoursApart > 48;
        }

    // Check for upcoming holidays (withing the next 30 days)
    function checkUpcomingHolidays() {
        let today = new Date ();
        let endDate = today.addDays(30);
        let startDate = today.subtractDays(30);
        let upcomingHolidayHeading = '\n\n--Upcoming holidays--';
        let pastHolidayHeading = '\n\n--Recent holidays--'
        let upcomingHolidayText = '';
        let pastHolidayText = '';
        for(date of oscarHolidays) {
            let holidayDate = new Date(date[0])
            // Check if holiday is between today and 30 days from now (inclusive)
            if((holidayDate >= today) && (holidayDate <= endDate)) {
                upcomingHolidayText += `\n${date[0]} is ${date[1]}`;
            }
            if((holidayDate >= startDate) && (holidayDate <= today)) {
                pastHolidayText += `\n${date[0]} was ${date[1]}`;
            }
        }
        if(upcomingHolidayText === '') {
            upcomingHolidayText += "\nNo holidays in the next 30 days."
        }
        if(pastHolidayText === '') {
            pastHolidayText += "\nNo holidays in the past 30 days."
        }

        return upcomingHolidayHeading + upcomingHolidayText + pastHolidayHeading + pastHolidayText;
    }

// Change tabIndex, typically to 0 or -1 in response to when content hidden or shown
function changeTabIndex(list, newIndex) {
    for (i = 0; i < list.length; i++) {
        document.getElementById(list[i]).tabIndex = newIndex;
    }
}

// Show or hide additional content (used for IRO preview, settings page diagnosis list and drug list)
function showList(target) {
    // Hide/show the entire div
    let div = document.getElementById(target);
    div.classList.toggle('hideContent');
    div.classList.toggle('showContent');
    div.classList.toggle('overflow-hidden');
    div.classList.toggle('overflow-visible');

    // Hide/show the Add symbol
    let add = target + 'Add';
    let addSpan = document.getElementById(add);
    addSpan.classList.toggle('hideContent');
    addSpan.classList.toggle('showContent');

    // Hide/show the Remove symbol
    let remove = target + 'Remove'
    let removeSpan = document.getElementById(remove);
    removeSpan.classList.toggle('hideContent');
    removeSpan.classList.toggle('showContent');
}

function showInfo(info) {
    let div = document.getElementById(info);
    div.classList.toggle('hideContent');
    div.classList.toggle('showContent');  
}

function copyIROtext() {
    addSavedNote('iro');
    let element = 'iroCompleteNote';
    let textToCopy = document.getElementById(element).innerText;
    navigator.clipboard.writeText(textToCopy);

    let spanName = element + 'Copied';
    animateText(spanName);
}

// show content
function showContent(element) {
    document.getElementById(element).classList.add('showContent');
    document.getElementById(element).classList.remove('hideContent');
}

function hideContent(element) {
    document.getElementById(element).classList.add('hideContent');
    document.getElementById(element).classList.remove('showContent');
}

function showOverflow(element) {
    document.getElementById(element).classList.add('overflow-visible');
    document.getElementById(element).classList.remove('overflow-hidden');
}

function hideOverflow(element) {
    document.getElementById(element).classList.add('overflow-hidden');
    document.getElementById(element).classList.remove('overflow-visible');
}


/* ||| Theme changer */
function changeTheme(theme) { 
    let htmlTag = document.getElementsByTagName("html")[0];
    
    if (htmlTag.hasAttribute("data-theme")) { // Check for non-default theme
        htmlTag.removeAttribute("data-theme"); // Remove theme
    }
    htmlTag.setAttribute("data-theme", theme); // Add new theme
    localStorage.setItem('theme', theme); // Save theme
}

/* || Settings */
const settingDefault = {
    alwaysShowQuantity: 'yes',
    autoselectAppeal: 'no',
    requireAge: 'no',  
    showTimer: 'yes',
    showTheme: 'yes',
    showOutcome: 'no',
}

const savedTheme = localStorage.getItem('theme');
document.getElementsByTagName("html")[0].setAttribute("data-theme", savedTheme); // Add previously saved theme

function setDefaults() {
    for (setting in settingDefault) {
        let item = localStorage.getItem(settingDefault[setting]);
        if (item == '') {
            localStorage.setItem(setting, settingDefault[setting]);
        }
    }
}

/* || Timer */
var timeElapsed = 0;
var myTimer = 0;
var mm = 0;
var ss = 0;

function startTimer() {
    resetTimer();
    let time = document.getElementById('time');
    myTimer = setInterval(
        function() {
            timeElapsed += 1;
            ss = timeElapsed % 60;
            mm = Math.floor(timeElapsed/60);
            seconds = ss.toString().padStart(2, '0');
            timeShown = mm + ":" + seconds;
            time.innerText = timeShown;
        }, 1000
    );
}

function resetTimer() {
    timeElapsed = 0;
    ss = 0;
    mm = 0;
    seconds = 0;
    clearInterval(myTimer);
    document.getElementById('time').innerText = "0:00";
}




/* || Word prediction */
const drugNameList = [];
// Get list of drug names from each entry in drugDatabase
    for(i = 0; i < drugDatabase.length; i++) {
        drugNameList.push(drugDatabase[i].drug);
    }
    drugNameList.sort(function (a, b) {
        return a.localeCompare(b);
    });

const diagnosisNameList = [];

// Build list of diagnoses
    // Pull from drug database
    for(i = 0; i < drugDatabase.length; i++) {
        diagnosisNameList.push(drugDatabase[i].diagnosis);
        diagnosisNameList.push(drugDatabase[i].altDiagnosis);
    }

    // Add manually created list
    combinedDiagnosisList = [...fullDiagnosisList, ...diagnosisNameList];

    // Remove duplicates
    noDuplicatesCombinedDiagnosisList = [...new Set(combinedDiagnosisList)];

    // Sort without regard to capitalization
    noDuplicatesCombinedDiagnosisList.sort(function (a, b) {
        return a.localeCompare(b);
    });

// Text prediction, currently used for drug name and diagnosis.
function predictWords(
        inputLetters, // Value of the element being typed
        wordList, // Word bank 
        source, // ID of the element being typed
        destination // ID of the element the result will show up in
        ) {
            
    // Add event listenter is on window.onload function for when suggestion is accepted (i.e. press enter or tab)
    let suggestion = document.getElementById(destination);
    let wordName = document.getElementById(source);
    
    // If there is no text in the input, do not make a suggestion
    if(wordName.value == '') {
        suggestion.innerText = '';
        
    } else {
        // Case-insensitive regex that anchors to the beginning of the word
        let regex = new RegExp("^" + inputLetters, "i");
            
        // Filter the array and return top match. Change slice second number to include additional results.
        suggest = wordList.filter(word => regex.test(word)).slice(0, 1); 
        suggestion.innerText = suggest;    
    }
}

