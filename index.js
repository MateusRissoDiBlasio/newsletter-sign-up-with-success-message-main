var viewportWidth = window.innerWidth;
function updateScreenSize(){
    viewportWidth = window.innerWidth;
}

window.addEventListener('resize', updateScreenSize);

const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
var validationResult = false;

const formContainer = document.getElementById('formContainer');
const successSubmit = document.getElementById('successSubmit');

const email = document.getElementById('emailInput');
const errorMsg = document.getElementById('errorMsg');
const emailOutput = document.getElementById('emailOutput');
const imgContainer = document.getElementById('imgContainer');
const submitBtn = document.getElementById('submitBtn');
const returnBtn = document.getElementById('returnBtn');
const main = document.getElementById('container');
submitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    validationResult = regex.test(email.value);
    // console.log(validationResult);

    if(validationResult === true){
        imgContainer.style.display = 'none';
        formContainer.style.display = 'none';
        successSubmit.style.display = 'flex';
        emailOutput.innerText = email.value;

        if(viewportWidth >= 768){
            main.style.padding = '64px';
            main.style.width = '376px';
            main.style.height = '392px';
        }
    }


    if(validationResult === false){
        errorMsg.style.opacity = '1';
        email.style.backgroundColor = 'hsl(4, 100%, 67%, 0.1)';
        email.style.border = '1px solid hsl(4, 100%, 67%)';
        email.style.color = 'hsl(4, 100%, 67%)';
        email.style.fontWeight = '400';
    }
});

submitBtn.addEventListener("keydown", function(e) {
    e.preventDefault();
    if (e.key === "Enter") {
        e.click();
    }
})

email.addEventListener('focus', () => {

    email.style.color = 'hsl(235, 18%, 26%)';

})

returnBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.reload();
});