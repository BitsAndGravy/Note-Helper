window.onload = function() {
    setDefaults();
    createThemeOptions();
    createStateSelectOptions();
    checkState();
    document.getElementById('themeSelect').value = localStorage.getItem('theme');
    processDates();

    let form = document.getElementById('mainForm');
    // CaseType only changes when you leave the field. Using onChange still ran the function for each result when typing to find an object.
    let isFocused = false;
    const caseType = document.getElementById('caseType');

    caseType.addEventListener('focus', () => {
        isFocused = true;
    });

    // Run when element loses focus
    caseType.addEventListener('blur', () => {
        isFocused = false;
        runMyFunction();
    });

    function runMyFunction() {
        if (isFocused) return;
        caseTypeSelection();
    }
        
    // Check setting for always show quantity
        let showQuantity = localStorage.getItem('alwaysShowQuantity');
        let showQuantityDiv = document.getElementById('quantityDiv');

        if (showQuantity == 'yes') {
            showQuantityDiv.classList.add("showContent");
        } else {
            showQuantityDiv.classList.add("hideContent");
            document.getElementById('quantity').tabIndex = -1;
            document.getElementById('falseQL').tabIndex = -1;
        }

    // Chech setting for show theme select
        let showTheme = localStorage.getItem('showTheme');
        let themeElement = document.getElementById('themeSelect');

        if(showTheme == 'no') {
            themeElement.classList.add("opacity-0");
        }

    // Check setting for show timer
        let showTimer  = localStorage.getItem('showTimer');
        let showTimerSpan = document.getElementById('time');

        if (showTimer == 'yes') {
            showTimerSpan.classList.add('showTimer');
        } else {
            showTimerSpan.classList.add('display-none');
        }

    // Check setting for show outcome inputs
        let showOutcome = localStorage.getItem('showOutcome');

        if (showOutcome == 'yes') {
            document.getElementById('outcomeDiv').classList.add("showContent");
        } else {
            showQuantityDiv.classList.add("hideContent");
            form.outcomeApprove.tabIndex = 0;
            form.outcomeDeny.tabIndex = 0;
        }

    /* || Word prediction, see predictWords() in functions */
    
        // Drug name: Start typing in the drug name field for suggestion to appear. Hit Enter or Tab to accept drug name suggestion.
        const drugInput = document.getElementById('drug');
        const drugSuggestion = document.getElementById('drugSuggestion');

        drugInput.addEventListener('keydown', function(e) {
            
            // Check if the pressed key is "Enter" or "tab"
            if (((e.key === 'Enter') || (e.key === 'Tab')) && drugSuggestion.innerText != '') {
                drugInput.value = drugSuggestion.innerText;
                drugSuggestion.innerText = '';
                getQuantity();
            }
        });

        // Diagnosis: Start typing in diagnosis field for suggestion to appear. Hit Enter or Tab to accept drug name suggestion.
        const diagnosisInput = document.getElementById('diagnosis');
        const diagnosisSuggestion = document.getElementById('diagnosisSuggestion');

        diagnosisInput.addEventListener('keydown', function(e) {
            
            // Check if the pressed key is "Enter"
            if (((e.key === 'Enter') || (e.key === 'Tab')) && diagnosisSuggestion.innerText != '') {
                diagnosisInput.value = diagnosisSuggestion.innerText;
                diagnosisSuggestion.innerText = '';     
                preSaveFunctions();       
            }
        });

        // MD Specialty: Start typing in first MD specialty field for suggestion to appear. Hit Enter or Tab to accept drug name suggestion.
        const mdInput = document.getElementById('mdSpecialty');
        const mdSuggestion = document.getElementById('mdSpecialtySuggestion');

        mdInput.addEventListener('keydown', function(e) {
            
            // Check if the pressed key is "Enter"
            if (((e.key === 'Enter') || (e.key === 'Tab')) && mdSuggestion.innerText != '') {
                mdInput.value = mdSuggestion.innerText;
                mdSuggestion.innerText = '';     
                preSaveFunctions();       
            }
        });

    /* Error message animation listener */
    const alertAnimation = document.getElementById('alert');

    alertAnimation.addEventListener('animationend', () => {
        alertAnimation.classList.remove('shake');
    });
};

function createThemeOptions () {

    for(theme in themeBook) {
            let name = themeBook[theme].name;
            let title = themeBook[theme].title;
            // let group = themeBook[theme].group;
            let optGroup = themeBook[theme].optGroup;

            let option = document.createElement('option');
            option.value = name;
            option.innerHTML = title;

            let destination = document.getElementById(optGroup);
            destination.appendChild(option);
    };
}

// When refresh symbol clicked next to reject code.
function resetReject() {
    let rejects = [
        'standardPA',
        'nonFormulary',
        'stepTherapy',
    ]

    for (let reject of rejects) {
        document.getElementById(reject).checked = false;
    }
    preSaveFunctions();
}

// If source is changed to anything other than web, mark qset result as incomplete.
function qsetResultUpdate() {
    let form = document.getElementById('mainForm');
    
    if(form.source.value !== 'ePA (web)') {
        form.qsetDenial.checked = true;
    }
}

function outcomeValidation() {
    // let approve = document.getElementById('outcomeApprove');
    let deny = document.getElementById('outcomeDeny');
    let nmi = document.getElementById('outcomeNMI');
    let be = document.getElementById('outcomeBE');

    if(deny.checked) {
        nmi.disabled = false;
        be.disabled = false;
        
    } else { // If Approve selected:
        nmi.disabled = true;
        nmi.checked = false;

        be.disabled = true;
        be.checked = false;
    }
}

/* || Appeals and IRO stuff */

// Creates note from text and textarea inputs
function buildIROnote() {
    let iro = document.getElementById('iroForm');

    let iroNote = `Type of Request: ${iro.typeOfRequest.value}\n`;
        iroNote += `Board-Certified Specialty Requested: ${iro.specialtyRequested.value}\n`; 
        iroNote += `IRO Due Date: ${iro.iroDueDate.value}\n\n`;
        iroNote += iro.iroClinicalSummary.value + '\n\n';
        iroNote += iro.iroQuestions.value;

    document.getElementById('iroCompleteNote').innerText = iroNote;
    iroTotalCharacterCountCheck(iroNote);
}

// Character count for IRO clinical summary
function iroClinicalCharacterCountCheck() {
    let text = document.getElementById('iroClinicalSummary').value;
    let charCount = document.getElementById('iroClinicalCharacterCount');

    // Shows character count
    charCount.innerText = text.length + "/1000";

        if(text.length < 800) {
            charCount.className = 'characterLimitGreen';

        } else if (text.length < 900) {
            charCount.className = 'characterLimitYellow';

        } else if (text.length < 1001) {
            charCount.className = 'characterLimitOrange';

        } else if (text.length >= 1001) {
            charCount.className = 'characterLimitRed';
        }
}

// Character count for IRO request
function iroTotalCharacterCountCheck(text) {
    let charCount = document.getElementById('iroTotalCharacterCount');

    // Shows character count
    charCount.innerText = text.length + "/2000";

        if(text.length < 1500) {
            charCount.className = 'characterLimitGreen';

        } else if (text.length < 1750) {
            charCount.className = 'characterLimitYellow';

        } else if (text.length < 2001) {
            charCount.className = 'characterLimitOrange';

        } else if (text.length >= 2001) {
            charCount.className = 'characterLimitRed';
        }
}

/* || Appeal denial language builder */

const appealOptionsList = [
    'mdSpecialty',   
    'sendToIRO',               
    'appealDenial',            
    'A3copyButton',             
]

const appealBuilderList = [
    'mdSpecialty', 
    'sendToIRO',   
    'specialtyAppealsTrackerLink',
    'appealDLtype',
    'appealCondition',
    'appealReasonNo',
    'appealReasonYes',
    'newInformationNo',
    'newInformationYes',
    'appealDenialReasons',
    'criteriaName',
    'appealDenial2',
    'createDenialLanguageButton',
    'copyDenialLanguageButton',
]

function appealBuilderUpdate() {
    // Updates if denial reason is shown
    showAppealReason();

    // Relating to the template selected
    appealDenialLanguageTypeUpdate(); // Selects predicted template
    appealDLtypeChanged(); // Updates template

    // Relating to the state selected
    updateTemplateOptions(); // Restricts use of NF templates for certain states
    updateSection(); // Updates section heading that the benefit exclusion can be found under in the certificate of coverage
}

    function appealDenialLanguageTypeUpdate() {
        let rejectCode = document.getElementById('rejectCode').value;
        let rejectQL = document.getElementById('quantityLimit').checked;
        let appealDLtype = document.getElementById('appealDLtype');

        // First select by condition
        if (rejectCode === '75-Standard PA') {
            appealDLtype.value = 'standardPA';
        } else if (rejectCode === '70-Non-formulary') {
            appealDLtype.value = 'nonFormulary';
        } else if (rejectQL) {
            appealDLtype.value = 'quantityLimit';
        }

        // Then update by state restrictions; unable to do NF in these states.
        let state = document.getElementById('state').value;
        if ((state === 'NY' || state === 'VA')) {
            appealDLtype.value = 'standardPA';
        }
    }

    function appealDLtypeChanged() {
        let form = document.getElementById('appealForm');
        let template = form.appealDLtype.value;
        let BE = 'benefitExclusion';
        let NFO = 'nonFormularyOffLabel';

        if (template === BE) {
            showContent('benefitExclusionInputs');

            hideContent('appealDenialReasonsDiv');
            hideContent('criteriaNameDiv');
            hideContent('nonFormularyOffLabelInputs');

            let newState = getStateName();
            document.getElementById('BEstate').options[newState].selected = true;
            updateSection();
            

        } else if (template === NFO) {
            showContent('criteriaNameDiv');
            showContent('nonFormularyOffLabelInputs');

            hideContent('appealDenialReasonsDiv');
            hideContent('benefitExclusionInputs');
        } else {
            showContent('appealDenialReasonsDiv')
            showContent('criteriaNameDiv');

            hideContent('benefitExclusionInputs');
            hideContent('nonFormularyOffLabelInputs');
        }
    }

    function updateTemplateOptions() {
        // Restricts denial language templates for NY and VA; not allowed to use NF language.
        let state = document.getElementById('state').value;
        let appealDLtype = document.getElementById('appealDLtype');
        if ((state === 'NY') || (state === 'VA')) {
            appealDLtype.options[1].disabled = true;
            appealDLtype.options[2].disabled = true;
        } else {
            appealDLtype.options[1].disabled = false;
            appealDLtype.options[2].disabled = false;
        };
    }

// Shows/hides provider's reason for appeal based on radio selection
function showAppealReason() {
    let reasonNo = document.getElementById('appealReasonNo');
    let reasonText = document.getElementById('appealReasonText');

    if (reasonNo.checked) {
        hideContent('appealReasonDiv');
        reasonText.tabIndex = -1;
    } else {
        showContent('appealReasonDiv');
        reasonText.tabIndex = 0;
    }
}

// Checks if there is a period at the end of the text; avoids duplicate periods
// Would like to update to add period if missing, do not add period if one is present. Would need to trim whitespace first.
function appealReasonTextCheck() {
    let ele = document.getElementById('appealReasonText');
    let text = ele.value;
    if(text.slice(-1) === '.' || text.slice(-2) === '. ') {
        ele.style.backgroundColor = 'red';
    } else {
        ele.style.backgroundColor = '';
    }
}

// For appeal denial language
function updateSection() {
    // Updates section heading that the benefit exclusion can be found under in the certificate of coverage
    if (document.getElementById('BEstate').value === 'New Jersey') {
        document.getElementById('section').value = 'Exclusions';
    } else {
        document.getElementById('section').value = 'Pharmacy Benefits';
    };
}

// Heart of the appeal denial language builder.
function createDenialLanguage() {

    let form = document.getElementById('appealForm');
    let template = form.appealDLtype.value;
    let BE = 'benefitExclusion';
    let NF = 'nonFormulary';
    let NFO = 'nonFormularyOffLabel';
    let PA = 'standardPA';
    let QL = 'quantityLimit';

    let denialLanguageText = '';

    // Heading 
        // Condition
        if ((template === PA) || 
        (template === NF) || 
        (template === NFO) || 
        (template === QL)) {
            denialLanguageText += `We have received a request for the treatment of ${form.appealCondition.value}. Based on the information provided, this request was not approved. `
        } else if (template === BE) {
            denialLanguageText += `We have received a request for the treatment of ${form.appealCondition.value}. Based on the information provided, this request was not approved since ${form.BEreason.value} is not covered by your current plan. `
        }

        // Appeal reason
        if (form.appealReasonYes.checked) {
            denialLanguageText += `Your appeal states that the denial is being appealed because ${form.appealReasonText.value}. `;
        } else if (form.appealReasonNo.checked && 
        ((template === PA) || 
        (template === BE) || 
        (template === QL))) {
            denialLanguageText += 'Your doctor did not provide a reason why the denial is being appealed. ';
        } else if (form.appealReasonNo.checked && 
        ((template === NF) || 
        (template === NFO))) {
            denialLanguageText += 'Your doctor did not provide a reason why the requested medication is being appealed. ';
        }

        // New information
        denialLanguageText += form.newInformationCheckbox.value;
        denialLanguageText += '\n\n';

    // Denial reason
        // Standard PA
        if (template === PA) {
            denialLanguageText += 'Your current records with us and the information submitted by your doctor do not meet the following criteria: ';
            denialLanguageText += '\n\n';
            denialLanguageText += appealDenialReasons.value;
            denialLanguageText += '\n\n';
        } else

        // Quantity limit
        if (template === QL) {
            denialLanguageText += 'This medication has a quantity limit which means only a certain amount of medication is allowed per month. ';
            denialLanguageText += `This medication is limited to _____ per _____ days. `;
            denialLanguageText += `Your doctor requested a quantity of _____ per _____ days which is above this limit. `;
            denialLanguageText += 'Your current records with us and the information submitted by your doctor do not show you meet the following criteria: ';
            denialLanguageText += '\n\n';
            denialLanguageText += appealDenialReasons.value;
            denialLanguageText += '\n\n';
        } else

        // Non-formulary
        if (template === NF) {
            denialLanguageText += 'Your current records with us and the information submitted by your doctor do not show you meet the following criteria for non-formulary drugs: ';
            denialLanguageText += '\n\n';
            denialLanguageText += appealDenialReasons.value;
            denialLanguageText += '\n\n';
        }

        // Non-formulary Off-label
        if (template === NFO) {
            denialLanguageText += 'Your current records with us and the information submitted by your doctor do not show you meet the following criteria for non-formulary drugs: ';
            denialLanguageText += '\n\n';
            denialLanguageText += '- the requested product is being used for a Food and Drug Administration (FDA)-approved or compendia (a collection of clinical data and evidence)-supported indication. ';
            denialLanguageText += `A diagnosis of ${form.submittedDiagnosis.value} is not a FDA-approved or compendia-supported use for the requested product. `
            denialLanguageText += `FDA-approved and/or compendia-supported diagnoses for ${form.requestedProduct.value} include ${form.coveredIndications.value}. `
            denialLanguageText += '\n\n';
        }

        // Benefit exclusion: None

    // Ending statement
        denialLanguageText += 'We recommend you reach out to your doctor to discuss this information and treatment alternatives. ';
        denialLanguageText += '\n\n';

    // Reference
        // Benefit exclusion 
        if (template === BE) {
            //let stateFullName = getStateName();
            denialLanguageText += `Reference: Oscar Certificate of Coverage, ${form.BEstate.value} 2026, ${form.exchangeStatus.value} Exchange, ${form.planName.value}, ${form.section.value} `;
        } else {
            denialLanguageText += form.criteriaName.value;
        }

    // Finishing touches
    document.getElementById('appealDenial2').value = denialLanguageText;
    addSavedNote('denialLanguage');
    navigator.clipboard.writeText(denialLanguageText);
    animateText("createDenialLanguageTextAnimation");

}

    function getStateName() {
        let state = document.getElementById('state').value;
        if (state === 'AL') {return 'Alabama'}
        else if (state === 'AZ') {return 'Arizona'}
        else if (state === 'FL') {return 'Florida'}
        else if (state === 'GA') {return 'Georgia'}
        else if (state === 'IA') {return 'Iowa'}
        else if (state === 'IL') {return 'Illinois'}
        else if (state === 'KS') {return 'Kansas'}
        else if (state === 'MI') {return 'Michigan'}
        else if (state === 'MO') {return 'Missouri'}
        else if (state === 'MS') {return 'Mississippi'}
        else if (state === 'NC') {return 'North Carolina'}
        else if (state === 'NE') {return 'Nebraska'}
        else if (state === 'NJ') {return 'New Jersey'}
        else if (state === 'NY') {return 'New York'}
        else if (state === 'OH') {return 'Ohio'}
        else if (state === 'OK') {return 'Oklahoma'}
        else if (state === 'PA') {return 'Pennsylvania'}
        else if (state === 'SC') {return 'South Carolina'}
        else if (state === 'TN') {return 'Tennessee'}
        else if (state === 'TX') {return 'Texas'}
        else if (state === 'VA') {return 'Virginia'}
        else {'[please add state]'};
    }

// When copy button clicked in appeal denial language section
function copyDenialLanguage() {
    let textToCopy = document.getElementById('appealDenial2').value;
    addSavedNote('denialLanguage');
    navigator.clipboard.writeText(textToCopy);
    animateText('copyDenialLanguageTextAnimation');
}

/* || Note history */
    const container = document.getElementById('saved-notes-container');

    function getFormattedTimestamp() {
        let now = new Date();
        let pad = (num) => String(num).padStart(2, '0');

        let day = pad(now.getDate());
        let month = pad(now.getMonth() + 1); // Months are zero-indexed
        let year = now.getFullYear();

        let hours = pad(now.getHours());
        let minutes = pad(now.getMinutes());
        let seconds = pad(now.getSeconds());

        return `${month}-${day}-${year} at ${hours}:${minutes}:${seconds}`;
    }

    function addSavedNote(saveType) {
        let title = '';
        let text = '';
        let containerType = '';

        // -1. Determine save type
        // Clicked Save button for note
        if(saveType === 'note') {
            title = document.getElementById('drug').value;
            text = notePreviewText;
            containerType = 'container';
        
        // Clicked Create or Copy for Appeal denial language builder
        } else if(saveType === 'denialLanguage') {
            title = 'Appeal DL';
            text = document.getElementById('appealDenial2').value;
            containerType = 'container-mini';

        // Clicked Copy for IRO note
        } else if(saveType === 'iro') {
            title = 'IRO note';
            text = document.getElementById('iroCompleteNote').innerText;
            containerType = 'container-mini';

        // Error
        } else {
            title = 'Error';
            text = 'Error - likely a missing or incorrect parameter';
            containerType = 'container';
        }


        // 0. Create section container 
        const sectionContainer = document.createElement('div');
        sectionContainer.className = 'background-color-primary';
        sectionContainer.classList.add(containerType);

        // 1. Create the new <section> element
        const newSection = document.createElement('section');

        // 2. Create heading and timestamp
        const heading = document.createElement('div');
        heading.className = 'align-center flex heading justify-space-between sticky-heading';

        const headingTitle = document.createElement('h3');
        headingTitle.textContent = title ? title : '[no drug name]';

        const timestamp = document.createElement('small');
        timestamp.textContent = `Saved ${getFormattedTimestamp()}`;
        timestamp.style.display = 'block';
        timestamp.className = 'padding-right-10';

        // 2. Create paragraph
        const paragraph = document.createElement('div');
        paragraph.className = 'padding-right-left-10';

        const paragraphText = document.createElement('p');
        paragraphText.textContent = text;

        // 3. Create action buttons container
        const btnGroup = document.createElement('div');
        btnGroup.className = 'btn-group footing';

        // Copy button 
        const copyBtn = document.createElement('button');
        copyBtn.textContent = 'Copy';
        copyBtn.className = 'copy-btn';
        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(paragraph.textContent);
                copyBtn.textContent = 'Copied!';
                setTimeout(() => (copyBtn.textContent = 'Copy'), 1500);
            } catch (err) {
                alert('Failed to copy text.');
            }
        });

        // Edit / Done toggle button
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.className = 'edit-btn';
        let isEditing = false;
        let editArea = null;

        editBtn.addEventListener('click', () => {
            if (!isEditing) {
                // Switch to edit mode: replace <p> with <textarea>
                editArea = document.createElement('textarea');
                editArea.className = 'edit-textarea';
                editArea.rows = 4;
                editArea.value = paragraphText.textContent;

                paragraphText.replaceWith(editArea);
                editArea.focus();
                editBtn.textContent = 'Done';
                isEditing = true;

                // Disable so unable to copy while editing
                copyBtn.style.backgroundColor = '#738C9C'
                copyBtn.style.color = '#c9c9c9';
                copyBtn.disabled = true;

            } else {
                // Save changes: replace <textarea> back with <p>
                paragraphText.textContent = editArea.value;
                editArea.replaceWith(paragraphText);
                editBtn.textContent = 'Edit';
                isEditing = false;

                // Enable to copy after saving 
                copyBtn.style.backgroundColor = '';
                copyBtn.style.color = '';
                copyBtn.disabled = false;
            }
        });

        // Remove button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Remove';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => sectionContainer.remove());

        // 4. Assemble and prepend to the top of the container
        btnGroup.append(copyBtn, editBtn, deleteBtn);
        heading.append(headingTitle, timestamp)
        paragraph.append(paragraphText);
        newSection.append(heading, paragraph, btnGroup);
        sectionContainer.append(newSection);
        container.prepend(sectionContainer);
    }

function showHelp() {
    let aboutElements = document.querySelectorAll('.about-container');
    aboutElements.forEach((element) => {
        element.classList.toggle('hideContent');
        element.classList.toggle('overflow-hidden');
    });
}