const mr = document.querySelectorAll('.box');
const body = document.querySelector('body');

mr.forEach(function(box){
    box.addEventListener('click', function(S){
        if(S.target.id === 'box1'){
            body.style.backgroundColor = '#3BC1A8'; 
        }if(S.target.id === 'box2'){
            body.style.backgroundColor = '#739EC9';
        }if(S.target.id === 'box3'){
            body.style.backgroundColor = '#67C090';
        }if (S.target.id === 'box4') {
    body.style.backgroundColor = 'white';
    body.style.backgroundImage =
        'radial-gradient(circle, red 3px, transparent 3px)';
    body.style.backgroundSize = '20px 20px';
}


    })
})