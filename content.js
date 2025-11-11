// Wait for the form to load
let subjectNameStored = "";
window.addEventListener('load', () => {
    const questions = document.querySelectorAll('div[role="listitem"]');
    subjectNameStored = savedSubjectName();
    addMasterCopyButton(questions);
    addIndividualCopyButtons(questions);
});

function savedSubjectName() {
    return new Promise((resolve) => {
        chrome.runtime.sendMessage({ action: 'getSubjectName888445684' });
        const listener = (message, sender, sendResponse) => {
            if (message.action === 'getSubjectNameResponse562797410578671') {
                chrome.runtime.onMessage.removeListener(listener);
                resolve(message.subjectName);
            }
        };

        chrome.runtime.onMessage.addListener(listener);
    });
}

// Add master copy button to the page
function addMasterCopyButton(questions) {
    const masterBtn = document.createElement('button');
    masterBtn.innerText = '📋 Copy All Questions';
    masterBtn.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        padding: 10px 15px;
        background: #4285f4;
        color: white;
        border: none;
        border-radius: 4px;
        font-weight: bold;
        cursor: pointer;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        opacity: 0.02;
        transition: opacity 0.2s;
    `;
    masterBtn.onmouseenter = () => masterBtn.style.opacity = '0.9';
    masterBtn.onmouseleave = () => masterBtn.style.opacity = '0.02';
    masterBtn.onclick = () => copyAllQuestions(questions);
    document.body.appendChild(masterBtn);
}

// Add individual copy buttons to each question
function addIndividualCopyButtons(questions) {
    questions.forEach((question) => {
        const copyButton = document.createElement('button');
        copyButton.innerHTML = '📋';
        copyButton.style.cssText = `
            margin-left: 8px;
            padding: 0;
            border: none;
            background: transparent;
            cursor: pointer;
            opacity: 0.05;
            transition: opacity 0.2s;
            font-size: 14px;
            position: relative;
            top: -2px;
            color: #5f6368;
        `;
        copyButton.onmouseenter = () => copyButton.style.opacity = '0.7';
        copyButton.onmouseleave = () => copyButton.style.opacity = '0.02';
        copyButton.onclick = (e) => {
            e.stopPropagation();
            copyQuestionData(question);
        };
        copyButton.title = "Copy question structure";

        const heading = question.querySelector('div[role="heading"]');
        if (heading) {
            heading.style.position = 'relative';
            heading.appendChild(copyButton);
        }
    });
}

// Copy all questions as JSON array
async function copyAllQuestions(questions) {
    const allQuestionsData = [];
    let errorCount = 0;
    console.log("Retrieving subject name...");
    let subjectName = await savedSubjectName();
    console.log("Subject Name Retrieved:", subjectName);

    questions.forEach(question => {
        try {
            const questionData = extractQuestionData(question);
            if (questionData) {
                allQuestionsData.push({
                    subject: subjectName || "Database Management System (Engineering Subject)",
                    ...questionData
                });
            }
        } catch (e) {
            console.error('Error processing question:', e);
            errorCount++;
        }
    });

    if (allQuestionsData.length > 0) {
        navigator.clipboard.writeText(JSON.stringify(allQuestionsData, null, 2));
        alert(`Copied ${allQuestionsData.length} question(s)! ${errorCount ? `(${errorCount} failed)` : ''}`);
    } else {
        alert('No questions found to copy!');
    }
}

// Extract data from single question
function extractQuestionData(questionElement) {
    const heading = questionElement.querySelector('div[role="heading"]');
    if (!heading) return null;
    
    // Clone and clean heading
    const clonedHeading = heading.cloneNode(true);
    clonedHeading.querySelectorAll('button').forEach(btn => btn.remove());
    
    let questionText = clonedHeading.innerText
        .trim()
        .replace(/\n\*/g, '')
        .replace(/📋/g, '')
        .replace(/Copy for AI/g, '');

    // Detect question type
    const isMCQ = !!questionElement.querySelector('div[role="radiogroup"]');
    const optionsList = isMCQ ? 
        Array.from(questionElement.querySelectorAll('div[role="radio"]'))
            .map(opt => {
                const label = opt.closest('label');
                return label ? label.querySelector('.aDTYNe')?.innerText.trim() : null;
            })
            .filter(opt => opt) : [];

    return {
        question: questionText,
        type: isMCQ ? 'mcq' : 'text',
        options: optionsList,
        instructions: "Answer this question based on the type and options (if MCQ)."
    };
}

// Copy handler for single question
function copyQuestionData(questionElement) {
    const questionData = extractQuestionData(questionElement);
    if (questionData) {
        navigator.clipboard.writeText(JSON.stringify({
            subject: "Database Management System (Engineering Subject)",
            ...questionData
        }, null, 2));
    }
}