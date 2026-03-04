
      


// take value from input
let btn = document.querySelector('.username');
if(btn){


btn.addEventListener('click',()=>{
    let name = document.querySelector('#userName').value;
    localStorage.setItem('userName',name);


})
}

// add value to top button
function setName(){
    let name = localStorage.getItem('userName');
    let userName = document.querySelector('.u-name');
    if(name && userName)
    userName.innerText=name;

}
setName();

// get genre detail
let add = document.querySelector('.add-gen');
if(add){
    add.addEventListener('click',()=>{
        let image = document.querySelector('.genre-file').value;
        let name = document.querySelector('#genre-name').value;
        let genres = JSON.parse(localStorage.getItem('genres'))||[];
        if(image && name){
            genres.push(
                {
                    img : image,
                    gname : name
                }
            )
        }
        localStorage.setItem('genres',JSON.stringify(genres));
        alert('genre added')

    })
}

// append each genre
let ul = document.querySelector('.g-ul');
if(ul){
let genres = JSON.parse(localStorage.getItem('genres'))||[];
genres.forEach(genre => {
    append(genre.img,genre.gname);
});
}

function append(img,name){
    let li = document.createElement('li');
    li.setAttribute('class','g-li');
    li.innerHTML=`
    <a href="./main.html">
                        <button class="g-btn m-">
                            <img src="../../assets/genre/${img}" alt="" class="g-img">
                            <div class="g-name">${name}</div>
                        </button>
                        
                    </a>
    `
    ul.appendChild(li);
}

// add genre to main page
let genBtn = document.querySelectorAll('.g-btn');
genBtn.forEach(gen => {
    gen.addEventListener('click',()=>{
        let gg = gen.querySelector('.g-name').innerText;
        localStorage.setItem('ggName',gg)
        console.log(gg);
        
    })
});
let ggheading = localStorage.getItem('ggName');
function appendgg(gname){
let gh = document.querySelector('.gghead')
if(gh)
gh.innerText=gname;


}
appendgg(ggheading)


// take book details
let bookAdd = document.querySelector('.bookAdd');
if(bookAdd){
    bookAdd.addEventListener('click',()=>{
        let bookimg = document.querySelector('#book-img').value;
        let bookfile = document.querySelector('#bookFile').value;
        let bookname = document.querySelector('.bookname').value;
        let author = document.querySelector('.authName').value;
        let genrename = document.querySelector('.genrename').value;
        let books = JSON.parse(localStorage.getItem('book'))||[];
        if(bookimg && bookfile && bookname && genrename){
            books.push(
                {
                    bimg : bookimg,
                    bfile : bookfile,
                    bname : bookname,
                    bauth : author,
                    bgenre : genrename
                }
            )
            localStorage.setItem('book',JSON.stringify(books))
        alert("book added")

        }

        
    })
}
    
            
            let gh = document.querySelector('.gghead')
            if(gh){
let books = JSON.parse(localStorage.getItem('book'))||[];
let tname = gh.innerText;
let it = books.filter((val)=>{
                return val.bgenre === tname
            })
            it.forEach(book => {
                
                    appendbooks(book); 
            })

            }
            
            console.log(it);
            
            
            
        
function appendbooks(book){
    let outer = document.querySelector('.c-ul');

    let li = document.createElement('li');
    li.innerHTML = `
    <div class="c-outer flx">
                    <img src="../../assets/books/${book.bimg}" alt="${book.bname}" class="books">
                    <p class="b-name">${book.bname}</p>
                    <p class="a-name">(${book.bauth})</p>
                    <button class="c-save c-btn">Save</button>
                    <button class="c-download c-btn">Download</button>
                    <button class="c-view c-btn">View</button>
                </div>
    `
    outer.append(li);
}



