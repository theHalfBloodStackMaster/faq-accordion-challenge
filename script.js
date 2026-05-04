

/* get question class from html ans store in the variable */
const questions = document.querySelectorAll(".questions");

console.log(questions);

questions.forEach((question) =>{
    question.addEventListener('click', () => {
        console.log('clicked');
        const item = question.closest('.faq-item');
        const isOpen = item.classList.toggle('open');
        const icon = question.querySelector('img');
        if(isOpen){
            icon.src = './assets/images/icon-minus.svg';
        }else{
            icon.src = './assets/images/icon-plus.svg'
        }
    })
})