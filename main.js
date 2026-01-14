const faqs = document.querySelectorAll('.faq');

faqs.forEach(faq => {
    faq.addEventListener('click', ()=>{
        console.log('clic')
        faqs.forEach(item =>{
            if(item !== faq){
                item.removeAttribute('open')

            }
        })
    })
    
})

 