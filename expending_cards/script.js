const panles = document.querySelectorAll('.panel');
panles.forEach((panel)=>{
    panel.addEventListener('click',()=>{
         removeActiveclass()
         panel.classList.add('active')
    })
})
function removeActiveclass(){
    panles.forEach((panel)=>{
        panel.classList.remove('active')
    })
}