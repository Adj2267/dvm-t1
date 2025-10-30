fetch('questions.json')
    .then(response => response.json())
    .then(data => {
        const results = [];
        for(ques of data){
            quesText = ques.question + "\n";
            for(opt of ques.options){
                quesText += opt + "\n"
            };
            let userAnswer = prompt(quesText);
            results.push({
                question: ques.question,
                answer: ques.answer,
                userAnswer: userAnswer
            })
            if(userAnswer === ques.answer){
                alert("Correct!");
            } else {
                alert("Wrong! The correct answer is: " + ques.answer);
            }
        }
        const report = JSON.stringify(results, null, 2);
        const blob = new Blob([report], {type: 'application/json'});
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'quiz_report.json';
        link.click();

        alert("Quiz completed! Your report has been downloaded.");
    })