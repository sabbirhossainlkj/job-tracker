//
let InterviewList = [];
let RejectedList = [];
let currentStatus = 'all'
//
let Total = document.getElementById('Total');
let Interview = document.getElementById('Interview');
let Rejected = document.getElementById('Rejected');
//
const allFilterBtn = document.getElementById('all-filter-btn')
const interviewFilterBtn = document.getElementById('Interview-filter-btn')
const rejectedFilterBtn = document.getElementById('Rejected-filter-btn')

//
const allCard = document.getElementById('all-card');
const mainContainer = document.querySelector('main');
const filterSection = document.getElementById('filterSection')
const deleteButtons = document.querySelectorAll(".delete-btn");

//
function calculateCount(){
    Total.innerText = allCard.children.length 
    Interview.innerText = InterviewList.length
    Rejected.innerText = RejectedList.length
}
calculateCount()

// toggle
function toggleStyle(id){
    const selected = document.getElementById(id)
    currentStatus = id
    // console.log(selected)
    if(id == 'Interview-filter-btn'){
        allCard.classList.add('hidden')
        filterSection.classList.remove('hidden')
        renderThriving ()
    }
    else if(id == 'all-filter-btn'){
        allCard.classList.remove('hidden')
        filterSection.classList.add('hidden')
    }
    else if(id=='Rejected-filter-btn'){
       allCard.classList.add('hidden')
       filterSection.classList.remove('hidden')
       renderRejected()
    }
}

//delete card
deleteButtons.forEach(button => {
        button.addEventListener("click", function () {
            const card = this.closest(".card");
            card.style.display = "none";
        });
    });
//
mainContainer.addEventListener('click',function(event){


    if(event.target.classList.contains('btn-Interview')){
        const parentNode = event.target.closest('.card');
    const companyName = parentNode.querySelector('.companyName').innerText
    const position = parentNode.querySelector('.position').innerText
    const location = parentNode.querySelector('.location').innerText
    const not = parentNode.querySelector('.not').innerText
    const description = parentNode.querySelector('.description').innerText
         parentNode.querySelector('.not').innerText = 'Interview'


    //
    const cardInfo = {
        companyName,
        position, 
        location, 
        not: 'Interview',
        description
    }
    console.log(cardInfo)

    const companyExist = InterviewList.find(item=> item.companyName == cardInfo.companyName)

    if(!companyExist){
        InterviewList.push(cardInfo)
    }
//
    RejectedList = RejectedList.filter(item=> item.companyName != cardInfo.companyName)

    if(currentStatus == 'Rejected-filter-btn'){
        renderRejected()
    }

    calculateCount()

    }
    else if(event.target.classList.contains('btn-Rejected')){
const parentNode = event.target.parentNode.parentNode;
    const companyName = parentNode.querySelector('.companyName').innerText
    const position = parentNode.querySelector('.position').innerText
    const location = parentNode.querySelector('.location').innerText
    const not = parentNode.querySelector('.not').innerText
    const description = parentNode.querySelector('.description').innerText
         parentNode.querySelector('.not').innerText = 'Rejected'


    //
    const cardInfo = {
        companyName,
        position, 
        location, 
        not: 'Rejected',
        description
    }

    const companyExist = RejectedList.find(item => item.companyName == cardInfo.companyName)

    if(!companyExist){
        RejectedList.push(cardInfo)
    }
      InterviewList = InterviewList.filter(item=> item.companyName != cardInfo.companyName)

      if(currentStatus == 'Interview-filter-btn'){
        renderThriving();
      }

    calculateCount()
    }
})

//
function renderThriving (){
    filterSection.innerHTML = ''

    for(let thrive of InterviewList){
        //    console.log(thrive);
                  
        let div = document.createElement('div');
        div.className = 'card border border-[#E6E7E9] p-8 shadow-lg space-y-6'
        div.innerHTML =  `
        <div class="left">
                    <div>
                        <p class="companyName text-neutral/80 font-medium">${thrive.companyName}</p>
                        <p class="position text-neutral/50">React Native Developer</p>
                    </div>
                    <p class="location text-sm text-gray-500 mt-2">Remote • Full-time • $130,000 – $175,000 </p>
                    <p class="not inline-block bg-[#EEF4FF] text-neutral font-semibold text-xs px-2 py-1 rounded mt-3">
                        ${thrive.not}</p>
                    <p class="description text-sm text-gray-600 my-5">
                        Build cross-platform mobile applications using React Native. Work on products used by millions
                        of users worldwide.
                    </p>
                    <div class="flex gap-3">
                        <button class="btn-Interview btn btn-soft border border-green-500 text-green-600">
                            INTERVIEW
                        </button>
                        <button class="btn-Rejected btn btn-soft border border-red-500 text-red-600">
                            REJECTED
                        </button>
                    </div>
                </div>
                <div class="absolute right-3 top-3">
                    <button class="btn btn-soft rounded-full"><i class="fa-regular fa-trash-can"></i></button>
                </div>
        `
        filterSection.appendChild(div)
    }
}
//
function renderRejected(){
    filterSection.innerHTML = ''

    for(let Rejected of RejectedList){
                  
        let div = document.createElement('div');
        div.className = 'card border border-[#E6E7E9] p-8 shadow-lg space-y-6'
        div.innerHTML = `
        <div class="left">
                    <div>
                        <p class="companyName text-neutral/80 font-medium">${Rejected.companyName}</p>
                        <p class="position text-neutral/50">React Native Developer</p>
                    </div>
                    <p class="location text-sm text-gray-500 mt-2">Remote • Full-time • $130,000 – $175,000</p>
                    <p class="not inline-block bg-[#EEF4FF] text-neutral font-semibold text-xs px-2 py-1 rounded mt-3">
                        ${Rejected.not}</p>
                    <p class="description text-sm text-gray-600 my-5">
                        Build cross-platform mobile applications using React Native. Work on products used by millions
                        of users worldwide.
                    </p>
                    <div class="flex gap-3">
                        <button class="btn-Interview btn btn-soft border border-green-500 text-green-600">
                            INTERVIEW
                        </button>
                        <button class="btn-Rejected btn btn-soft border border-red-500 text-red-600">
                            REJECTED
                        </button>
                    </div>
                </div>
                <div class="absolute right-3 top-3">
                    <button class="btn btn-soft rounded-full"><i class="fa-regular fa-trash-can"></i></button>
                </div>
        `
        filterSection.appendChild(div)
    }
}