
async function loadQuizData() {
  const response = await fetch('quiz.json');
  const data = await response.json();
  return data; 
}

renderTopics(loadQuizData());


async function renderTopics(data) {
  const dataArr = await data;
  dataArr.forEach(topic => {
    const topicList = document.getElementById('topics-list');
    const list = document.createElement('p');
    list.id = topic.id;
    list.textContent = topic.title;
    list.addEventListener('click', () => {
        getQuestionsByTopicId(topic, topic.id);
    });
    topicList.appendChild(list);
  });
}

function getQuestionsByTopicId(data, topicId) {
    let index = 0; 
    let score = 0;

    document.getElementById('topics-view').style.display = "none";
    document.getElementById('quiz-view').style.display = "block";
    
    showQuestion();

    function showQuestion() {
        const questionData = document.getElementById('question');
        const questions = data.questions[index];
        questionData.textContent = questions.question;
        const questionOption = document.getElementById("option");
        const submitBtn = document.getElementById("submit-btn");

        // Reset submit button state for the new question
        submitBtn.disabled = false;

        while (questionOption.firstChild) {
            questionOption.removeChild(questionOption.firstChild);
        }
        
        let inputElement = null;

        if (questions.type == 'number') {
            inputElement = document.createElement('input');
            inputElement.type = "number";
            questionOption.appendChild(inputElement);
        } else if (questions.type == "radio") {
            const options = questions.options;
            const indiv = document.createElement('div');
            options.forEach((option, ind) => {
                const radioDiv = document.createElement('div');
                radioDiv.className = 'radio-option';
                const input = document.createElement('input');
                input.type = "radio";
                input.name = "question";
                input.value = option;
                input.id = `option-${ind}`;
                
                const label = document.createElement("label");
                label.setAttribute("for", `option-${ind}`);
                label.textContent = option;
                
                radioDiv.appendChild(input);
                radioDiv.appendChild(label);
                indiv.appendChild(radioDiv);
            });
            questionOption.appendChild(indiv);
        } else {
            inputElement = document.createElement('input');
            inputElement.type = 'text';
            questionOption.appendChild(inputElement);
        }

        const scr = document.getElementById("score");
        const res = document.getElementById('res');

        submitBtn.onclick = () => {
            let ans = "";
            if (questions.type === "radio") {
                const checkedRadio = questionOption.querySelector('input[name="question"]:checked');
                if (checkedRadio) ans = checkedRadio.value;
            } else if (inputElement) {
                ans = inputElement.value;
            }

            // Require an answer to be provided before evaluating
            if (ans.trim() === "") return;

            
            submitBtn.disabled = true;

            const inputs = questionOption.querySelectorAll('input');
            inputs.forEach(input => input.disabled = true);

            if (ans == questions.answer) {
                score++;
                scr.textContent = `Score:${score}`;
                res.textContent = "Right Answer";
                res.style.color = 'green';
            } else {
                res.textContent = "Wrong Answer";
                res.style.color = 'red';
            }
        };

        document.getElementById("next-btn").onclick = () => {
            res.textContent = "";
            index++;
            if (index >= data.questions.length) {
                showResult();
            } else {
                showQuestion();
            }
        };

        function showResult() {
            document.getElementById('quiz-view').style.display = "none";
            res.textContent = `Your Score:${score}`;
        }
    }
}