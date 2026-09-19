let allSections = [];
let questionsData = [];
let currentQuestionIndex = 0;
let userAnswers = {}; 
let isReviewMode = false;

// DOM Elements
const setupScreen = document.getElementById('setup-screen');
const sectionScreen = document.getElementById('section-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const dataInput = document.getElementById('data-input');
const startBtn = document.getElementById('start-btn');
const fileInput = document.getElementById('file-input');
const sectionList = document.getElementById('section-list');
const backToSetupBtn = document.getElementById('back-to-setup-btn');
const startSelectedBtn = document.getElementById('start-selected-btn');
const shuffleToggle = document.getElementById('shuffle-toggle');
if (shuffleToggle) shuffleToggle.onclick = () => shuffleToggle.classList.toggle('selected');

const questionNav = document.getElementById('question-nav');
const questionTitle = document.getElementById('question-title');
const questionProgress = document.getElementById('question-progress');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitQuizBtn = document.getElementById('submit-quiz-btn');

const scoreText = document.getElementById('score-text');
const reviewBtn = document.getElementById('review-btn');
const restartBtn = document.getElementById('restart-btn');
const newQuizBtn = document.getElementById('new-quiz-btn');
const retryWrongBtn = document.getElementById('retry-wrong-btn');

let wrongQuestionsData = [];

const templateData = `# Chương 1
Ai chủ trì hội nghị hợp nhất 3 tổ chức cộng sản của nước ta?
A. Trịnh Đình Cửu.
B. Trần Phú.
C. Nguyễn Ái Quốc.
D. Lê Hồng Phong.
C.

Ai là người bàn nhiều về cuộc đấu tranh chống chủ nghĩa đế quốc?
A. C.Mác.
B. Ph. Ăngghen.
C. V.I.Lênin.
D. Hồ Chí Minh.
C.

# Chương 2
Cách mạng giải phóng dân tộc muốn giành được thắng lợi phải:
A. Tiến hành chủ động và sáng tạo.
B. Dựa vào sự thắng lợi của cách mạng ở các nước thuộc địa khác.
C. Dựa vào sự thắng lợi của cách mạng vô sản ở chính quốc.
D. Dựa vào sự đoàn kết quốc tế.
A.

Cách mạng giải phóng dân tộc muốn giành được thắng lợi phải:
A. Thực hiện bằng con đường bạo lực.
B. Kết hợp lực lưỡng chính trị của quần chúng với lực lượng vũ trang của nhân dân.
C. Cả hai đáp án trên đều sai.
D. Cả hai đáp án trên đều đúng.
D.`;

if (!dataInput.value) {
    dataInput.value = templateData;
}

startBtn.addEventListener('click', () => {
    const text = dataInput.value.trim();
    if (!text) {
        alert("Vui lòng nhập danh sách câu hỏi!");
        return;
    }
    const parsed = [];
    parseTextToSections(text, "Danh sách câu hỏi", parsed);
    if (parsed.length === 0) {
        alert("Không tìm thấy câu hỏi hợp lệ nào!");
        return;
    }
    showSectionScreen(parsed);
});

fileInput.addEventListener('change', async (e) => {
    const files = e.target.files;
    if (files.length === 0) return;

    let parsedSections = [];
    for (let file of files) {
        const text = await file.text();
        const defaultName = file.name.replace(/\.[^/.]+$/, "");
        
        // Cố gắng parse nội dung file như là JSON trước
        // (vì một số file .md thực chất chứa cấu trúc JSON)
        try {
            const jsonData = JSON.parse(text);
            const sectionName = jsonData.title || defaultName;
            
            // Định dạng 1: JSON có chứa mảng questions
            if (jsonData.questions && Array.isArray(jsonData.questions)) {
                let sectionObj = { name: sectionName, questions: [] };
                
                jsonData.questions.forEach(q => {
                    let optionsArr = [];
                    let correctLetters = [];
                    if (q.options) {
                        for (let key in q.options) {
                            optionsArr.push(q.options[key]);
                        }
                    }
                    
                    let ans = q.answer || q.correct_answer;
                    if (ans) {
                        correctLetters = (ans.match(/[A-Z]/g) || []);
                    }
                    
                    sectionObj.questions.push({
                        question: q.question,
                        options: optionsArr,
                        correctLetters: correctLetters,
                        isMultipleChoice: correctLetters.length > 1,
                        answerStr: ans
                    });
                });
                
                if (sectionObj.questions.length > 0) {
                    parsedSections.push(sectionObj);
                }
            }
            
            // Định dạng 2: JSON có chứa mảng sections (các chương, phần)
            if (jsonData.sections && Array.isArray(jsonData.sections)) {
                jsonData.sections.forEach(sec => {
                    let secName = sec.section_name || sectionName;
                    let sectionObj = { name: secName, questions: [] };
                    
                    if (sec.questions && Array.isArray(sec.questions)) {
                        sec.questions.forEach(q => {
                            let optionsArr = [];
                            let correctLetters = [];
                            if (q.options) {
                                for (let key in q.options) {
                                    optionsArr.push(q.options[key]);
                                }
                            }
                            
                            let ans = q.answer || q.correct_answer;
                            if (ans) {
                                correctLetters = (ans.match(/[A-Z]/g) || []);
                            }
                            
                            sectionObj.questions.push({
                                question: q.question,
                                options: optionsArr,
                                correctLetters: correctLetters,
                                isMultipleChoice: correctLetters.length > 1,
                                answerStr: ans
                            });
                        });
                    }
                    
                    if (sectionObj.questions.length > 0) {
                        parsedSections.push(sectionObj);
                    }
                });
            }
        } catch (err) {
            // Nếu parse JSON bị lỗi (nghĩa là file định dạng văn bản bình thường)
            // thì sử dụng hàm parseTextToSections
            parseTextToSections(text, defaultName, parsedSections);
        }
    }
    
    if (parsedSections.length === 0) {
        alert("Không tìm thấy câu hỏi hợp lệ nào trong các file.");
        return;
    }
    
    showSectionScreen(parsedSections);
    fileInput.value = '';
});

backToSetupBtn.onclick = () => {
    sectionScreen.classList.remove('active');
    setupScreen.classList.add('active');
};

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

startSelectedBtn.onclick = () => {
    const selectedDivs = sectionList.querySelectorAll('.option.selected');
    questionsData = [];
    selectedDivs.forEach(div => {
        const idx = div.dataset.idx;
        const sectionQuestions = JSON.parse(JSON.stringify(allSections[idx].questions));
        questionsData = questionsData.concat(sectionQuestions);
    });
    
    if (questionsData.length === 0) {
        alert("Vui lòng chọn ít nhất một phần!");
        return;
    }
    
    if (shuffleToggle && shuffleToggle.classList.contains('selected')) {
        shuffleArray(questionsData);
        questionsData.forEach(q => {
            const originalCorrectIndices = q.correctLetters.map(letter => letter.charCodeAt(0) - 65);
            let mappedOptions = q.options.map((optText, i) => {
                return { text: optText, isCorrect: originalCorrectIndices.includes(i) };
            });
            shuffleArray(mappedOptions);
            q.options = mappedOptions.map(o => o.text);
            q.correctLetters = [];
            mappedOptions.forEach((o, i) => {
                if (o.isCorrect) q.correctLetters.push(String.fromCharCode(65 + i));
            });
        });
    }
    
    userAnswers = {};
    isReviewMode = false;
    sectionScreen.classList.remove('active');
    startQuiz();
};

function parseTextToSections(text, defaultSection, targetArray) {
    const rawBlocks = text.split(/\n\s*\n+/);
    let currentSection = defaultSection;
    
    for (let block of rawBlocks) {
        const lines = block.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        if (lines.length === 0) continue;
        
        if (lines.length === 1 && /^(#|Chương|Phần|Bài)/i.test(lines[0])) {
            currentSection = lines[0].replace(/^#\s*/, '');
            continue;
        }

        let optionStartIndex = -1;
        for (let i = 0; i < lines.length; i++) {
            if (/^[A-Z][.\-)]/.test(lines[i])) {
                optionStartIndex = i;
                break;
            }
        }

        if (optionStartIndex === -1) {
            if (lines.length === 1) {
                currentSection = lines[0].replace(/^#\s*/, '');
            }
            continue;
        }

        const questionLines = lines.slice(0, optionStartIndex);
        if (questionLines.length > 1 && /^(#|Chương|Phần|Bài)/i.test(questionLines[0])) {
            currentSection = questionLines[0].replace(/^#\s*/, '');
            questionLines.shift(); 
        }

        const answerStr = lines[lines.length - 1];
        
        const options = [];
        let currentOption = "";
        for (let i = optionStartIndex; i < lines.length - 1; i++) {
            if (/^[A-Z][.\-)]/.test(lines[i])) {
                if (currentOption) options.push(currentOption.replace(/^[A-Z][.\-)]\s*/, ''));
                currentOption = lines[i];
            } else {
                currentOption += " " + lines[i];
            }
        }
        if (currentOption) options.push(currentOption.replace(/^[A-Z][.\-)]\s*/, ''));

        const correctLetters = (answerStr.match(/[A-Z]/g) || []);
        if (correctLetters.length === 0) continue; 

        let sectionObj = targetArray.find(s => s.name === currentSection);
        if (!sectionObj) {
            sectionObj = { name: currentSection, questions: [] };
            targetArray.push(sectionObj);
        }

        sectionObj.questions.push({
            question: questionLines.join('\n'),
            options: options,
            correctLetters: correctLetters,
            isMultipleChoice: correctLetters.length > 1,
            answerStr: answerStr
        });
    }
}

function showSectionScreen(sections) {
    allSections = sections;
    setupScreen.classList.remove('active');
    sectionScreen.classList.add('active');
    
    sectionList.innerHTML = '';
    sections.forEach((sec, idx) => {
        const div = document.createElement('div');
        div.className = 'option selected';
        
        const cb = document.createElement('div');
        cb.className = 'option-checkbox';
        
        const text = document.createElement('span');
        text.innerText = `${sec.name} (${sec.questions.length} câu)`;
        
        div.appendChild(cb);
        div.appendChild(text);
        
        div.onclick = () => div.classList.toggle('selected');
        div.dataset.idx = idx;
        sectionList.appendChild(div);
    });
}

function startQuiz() {
    currentQuestionIndex = 0;
    setupScreen.classList.remove('active');
    sectionScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    submitQuizBtn.style.display = 'block';
    renderNav();
    showQuestion(0);
}

function renderNav() {
    questionNav.innerHTML = '';
    questionsData.forEach((_, idx) => {
        const btn = document.createElement('button');
        btn.className = 'nav-btn';
        btn.innerText = idx + 1;
        btn.onclick = () => showQuestion(idx);
        questionNav.appendChild(btn);
    });
    updateNavUI();
}

function updateNavUI() {
    const btns = questionNav.querySelectorAll('.nav-btn');
    btns.forEach((btn, idx) => {
        btn.classList.remove('active');
        if (idx === currentQuestionIndex) {
            btn.classList.add('active');
        }
        
        const ansObj = userAnswers[idx];
        if (isReviewMode || (ansObj && ansObj.locked)) {
            const isCorrect = checkAnswerCorrect(idx);
            if (isCorrect) {
                btn.style.background = 'rgba(16, 185, 129, 0.2)';
                btn.style.borderColor = 'var(--success)';
            } else {
                btn.style.background = 'rgba(239, 68, 68, 0.2)';
                btn.style.borderColor = 'var(--danger)';
            }
        } else if (ansObj && ansObj.selected.length > 0) {
            btn.style.background = 'rgba(255, 255, 255, 0.1)';
            btn.style.borderColor = 'var(--text-muted)';
        } else {
            btn.style.background = '';
            btn.style.borderColor = '';
        }
    });
}

function checkAnswerCorrect(qIdx) {
    const q = questionsData[qIdx];
    const ansObj = userAnswers[qIdx] || { selected: [] };
    const selectedLetters = ansObj.selected.map(i => String.fromCharCode(65 + i));
    
    if (selectedLetters.length !== q.correctLetters.length) return false;
    const allCorrect = selectedLetters.every(l => q.correctLetters.includes(l));
    return allCorrect;
}

function showQuestion(index) {
    if (index < 0 || index >= questionsData.length) return;
    currentQuestionIndex = index;
    const q = questionsData[index];

    questionTitle.innerText = `Câu hỏi ${index + 1}`;
    questionProgress.innerText = `${index + 1} / ${questionsData.length}`;
    questionText.innerText = q.question;
    
    if (q.isMultipleChoice && !isReviewMode) {
        questionText.innerHTML += '<br><span style="font-size: 1rem; color: var(--accent); margin-top: 8px; display: inline-block;">(Câu hỏi có nhiều đáp án, vui lòng chọn tất cả đáp án đúng rồi ấn Kiểm tra)</span>';
    }

    optionsContainer.innerHTML = '';
    const ansObj = userAnswers[index] || { selected: [], locked: false };
    const isLocked = isReviewMode || ansObj.locked;

    q.options.forEach((optText, optIdx) => {
        const optLetter = String.fromCharCode(65 + optIdx);
        const optDiv = document.createElement('div');
        optDiv.className = 'option';
        
        if (ansObj.selected.includes(optIdx)) {
            optDiv.classList.add('selected');
        }

        const indicator = document.createElement('div');
        indicator.className = q.isMultipleChoice ? 'option-checkbox' : 'option-radio';

        const textSpan = document.createElement('span');
        const strong = document.createElement('strong');
        strong.innerText = optLetter + ". ";
        textSpan.appendChild(strong);
        textSpan.appendChild(document.createTextNode(optText));

        optDiv.appendChild(indicator);
        optDiv.appendChild(textSpan);

        if (isLocked) {
            optDiv.style.cursor = 'default';
            const isSelected = ansObj.selected.includes(optIdx);
            const isActuallyCorrect = q.correctLetters.includes(optLetter);
            
            if (isActuallyCorrect) {
                optDiv.classList.add('correct-reveal');
            } else if (isSelected && !isActuallyCorrect) {
                optDiv.classList.add('wrong-reveal');
            }
        } else {
            optDiv.onclick = () => toggleOption(optIdx);
        }

        optionsContainer.appendChild(optDiv);
    });
    
    if (q.isMultipleChoice && !isLocked) {
        const checkBtn = document.createElement('button');
        checkBtn.className = 'primary-btn';
        checkBtn.style.marginTop = '1rem';
        checkBtn.style.width = 'fit-content';
        checkBtn.innerText = 'Kiểm tra đáp án';
        checkBtn.onclick = () => {
            if (!userAnswers[index] || userAnswers[index].selected.length === 0) {
                alert('Vui lòng chọn ít nhất 1 đáp án!');
                return;
            }
            userAnswers[index].locked = true;
            showQuestion(index);
        };
        optionsContainer.appendChild(checkBtn);
    }

    prevBtn.disabled = index === 0;
    if (index === questionsData.length - 1) {
        nextBtn.innerText = isReviewMode ? "Kết Thúc Xem Lại" : "Nộp Bài";
    } else {
        nextBtn.innerText = "Câu Tiếp Theo";
    }

    updateNavUI();
}

function toggleOption(optIdx) {
    const q = questionsData[currentQuestionIndex];
    let ansObj = userAnswers[currentQuestionIndex] || { selected: [], locked: false };

    if (q.isMultipleChoice) {
        if (ansObj.selected.includes(optIdx)) {
            ansObj.selected = ansObj.selected.filter(i => i !== optIdx);
        } else {
            ansObj.selected.push(optIdx);
        }
        userAnswers[currentQuestionIndex] = ansObj;
        showQuestion(currentQuestionIndex);
    } else {
        ansObj.selected = [optIdx];
        ansObj.locked = true;
        userAnswers[currentQuestionIndex] = ansObj;
        showQuestion(currentQuestionIndex);
    }
}

prevBtn.onclick = () => showQuestion(currentQuestionIndex - 1);
nextBtn.onclick = () => {
    if (currentQuestionIndex === questionsData.length - 1) {
        if (isReviewMode) {
            quizScreen.classList.remove('active');
            resultScreen.classList.add('active');
        } else {
            submitQuiz();
        }
    } else {
        showQuestion(currentQuestionIndex + 1);
    }
};

submitQuizBtn.onclick = submitQuiz;

function submitQuiz() {
    if (!isReviewMode) {
        const unanswered = questionsData.length - Object.keys(userAnswers).filter(k => userAnswers[k].locked).length;
        if (unanswered > 0) {
            const confirm = window.confirm(`Bạn còn ${unanswered} câu chưa hoàn thành. Bạn có chắc chắn muốn nộp bài?`);
            if (!confirm) return;
        }
    }
    
    questionsData.forEach((_, idx) => {
        if (!userAnswers[idx]) userAnswers[idx] = { selected: [], locked: true };
        userAnswers[idx].locked = true;
    });
    
    calculateScore();
}

function calculateScore() {
    let score = 0;
    wrongQuestionsData = [];
    questionsData.forEach((q, idx) => {
        if (checkAnswerCorrect(idx)) {
            score++;
        } else {
            wrongQuestionsData.push(JSON.parse(JSON.stringify(q)));
        }
    });

    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    scoreText.innerText = `${score}/${questionsData.length}`;
    
    if (wrongQuestionsData.length > 0) {
        retryWrongBtn.style.display = 'inline-flex';
    } else {
        retryWrongBtn.style.display = 'none';
    }
    
    const percentage = score / questionsData.length;
    if (percentage === 1) {
        document.getElementById('feedback-text').innerText = "Xuất sắc! Bạn đã trả lời đúng tất cả các câu hỏi.";
    } else if (percentage >= 0.8) {
        document.getElementById('feedback-text').innerText = "Rất tốt! Kiến thức của bạn rất vững.";
    } else if (percentage >= 0.5) {
        document.getElementById('feedback-text').innerText = "Khá tốt. Cố gắng thêm một chút nữa nhé!";
    } else {
        document.getElementById('feedback-text').innerText = "Bạn cần ôn tập lại nhiều hơn. Hãy xem lại đáp án nhé!";
    }
}

reviewBtn.onclick = () => {
    isReviewMode = true;
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');
    submitQuizBtn.style.display = 'none';
    showQuestion(0);
};

restartBtn.onclick = () => {
    userAnswers = {};
    isReviewMode = false;
    submitQuizBtn.style.display = 'block';
    startQuiz();
};

retryWrongBtn.onclick = () => {
    questionsData = wrongQuestionsData;
    
    if (shuffleToggle && shuffleToggle.classList.contains('selected')) {
        shuffleArray(questionsData);
        questionsData.forEach(q => {
            const originalCorrectIndices = q.correctLetters.map(letter => letter.charCodeAt(0) - 65);
            let mappedOptions = q.options.map((optText, i) => {
                return { text: optText, isCorrect: originalCorrectIndices.includes(i) };
            });
            shuffleArray(mappedOptions);
            q.options = mappedOptions.map(o => o.text);
            q.correctLetters = [];
            mappedOptions.forEach((o, i) => {
                if (o.isCorrect) q.correctLetters.push(String.fromCharCode(65 + i));
            });
        });
    }
    
    userAnswers = {};
    isReviewMode = false;
    resultScreen.classList.remove('active');
    submitQuizBtn.style.display = 'block';
    startQuiz();
};

newQuizBtn.onclick = () => {
    resultScreen.classList.remove('active');
    setupScreen.classList.add('active');
    submitQuizBtn.style.display = 'block';
};
