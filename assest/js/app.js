
 

let productUrl = `https://fakestoreapi.com/products`; 

const spinner = document.getElementById('spinner');

const titleControl= document.getElementById('title');
const imageControl= document.getElementById('image');
const priceControl= document.getElementById('price');
const descriptionControl= document.getElementById('description');

const addProduct= document.getElementById('addProduct');
const updateProduct= document.getElementById('updateProduct');

const productContainer =document.getElementById('productContainer');
const productForm =document.getElementById('productForm');


let productArr = [];

function snackbar(msg,icon){
     swal.fire({ 
          title:msg,
          icon:icon,
          timer:3000
     })
} 



function tooltip(){ 
       $(function () {
          $('[data-toggle="tooltip"]').tooltip()
          })
}


async function fetchProduct(){ 
      spinner.classList.remove('d-none');
        try{ 
             let response = await  fetch(productUrl,{ 
                  method:'GET', 
                  headers:{ 
                     'Content-Type':'application/json', 
                     Auth:'Get token from'
                  }
             })  
               let data= await response.json(); 

               productArr=data;
                      console.log(productArr);
               createCards(data);
              tooltip();
         }catch{ 
             snackbar('Failed to load product', 'error');
         }
          finally{ 
               spinner.classList.add('d-none');
                 
          }          
}

fetchProduct()

function createCards(arr){
     let res  ='';

     arr.forEach((ele)=>{ 
             res+=`<div class="col-md-4 mt-5 mb-4" id=${ele.id}>
                            <div class="card productCard h-100">
                                <div class="card-header bg-primary" data-toggle="tooltip" data-placement="top" title="${ele.title}">
                                     <h4 class="text-warning">${ele.title}</h4>
                                </div>
                                <div class="card-body">
                                     <figure>
                                         <img src="${ele.image}" alt="">
                                        <figcaption>
                                               <h4 class="badge badge-warning mt-4">${ele.price}$</h4>
                                               <h5>Description</h5>
                                                  <p>${ele.description}</p>
                                        </figcaption>
                                     </figure>
                                </div>
                                <div class="card-footer d-flex justify-content-between">
                                   <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                   <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-warning"></i>

                                </div>
                            </div>
                        </div>` 
     }); 
     productContainer.innerHTML = res ;
}


async function onSubmit(eve){
      eve.preventDefault();

    let newObj = {  
             title:titleControl.value , 
             price:priceControl.value , 
             image:imageControl.value , 
             description:descriptionControl.value , 
            
    } 

      productArr.push(newObj)

      try{
          let response = await fetch(productUrl,{
               method : "POST",
               headers : {
                   "Content-Type" : "application/json" ,
                   Auth:'get token from' 
               },
               body : JSON.stringify(newObj)
          })

          let data =  await response.json();

          newObj.id = data.id;
          creatSingleCard(newObj)

     }catch{ 
             snackbar('Failed to load product', 'error');
         }
          finally{ 
               spinner.classList.add('d-none');
                 
          }      
     

}

function creatSingleCard(newObj){

    let div = document.createElement("div");

    div.className = "col-md-4 mt-5";

    div.id = newObj.id;
     div.innerHTML = `
                          <div class="card productCard h-100">
                                <div class="card-header bg-primary" data-toggle="tooltip" data-placement="top" title="${newObj.title}">
                                     <h4 class="text-warning">${newObj.title}</h4>
                                </div>
                                <div class="card-body">
                                     <figure>
                                         <img src="${newObj.image}" alt="">
                                        <figcaption>
                                               <h4 class="badge badge-warning mt-4">${newObj.price}$</h4>
                                               <h5>Description</h5>
                                                  <p>${newObj.description}</p>
                                        </figcaption>
                                     </figure>
                                </div>
                                <div class="card-footer d-flex justify-content-between">
                                   <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                   <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-warning"></i>

                                </div>
                            </div>
                                 `


     productContainer.prepend(div);
}


async function onRemove(ele){
      let removeId = ele.closest('.col-md-4').id;
      let removeUrl = `${productUrl}/${removeId}`;
      spinner.classList.remove('d-none');
   
   let result = await Swal.fire({
                    title: "Are you sure?",
                    text: "You won't be able to revert this!",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",
                    confirmButtonText: "Yes, delete it!"
               })
     try{

           let response = await fetch(removeUrl,{ 
                         method:'DELETE',
                          headers:{
                               "Content-Type" : "application/json" ,
                                 Auth:'get token from' 
                          }
           })
             if(!response.ok){ 
                 throw new Error(response);
             }
             await response.json();
             if(result.isConfirmed){

                  document.getElementById(removeId).remove(); 
                  snackbar('deleted successfully', 'success');
             }
      }
     catch(err){ 
              snackbar(err,'error');
        }
         finally{ 
             spinner.classList.add('d-none');
           
         }
     
}



function  onEdit(ele){
          let editId=ele.closest('.col-md-4').id;
          localStorage.setItem('editId',editId) ;
        
          let editObj =productArr.find((ele)=>ele.id == editId);
          
          titleControl.value= editObj.title;
          imageControl.value= editObj.image;
          descriptionControl.value= editObj.description;
          priceControl.value= editObj.price;
         
          addProduct.classList.add('d-none');
          updateProduct.classList.remove('d-none');
        
          window.scrollTo({top:0,behavior:'smooth'});
} 




async function onUpdate(){ 
   let updateId= localStorage.getItem('editId');
   let updateUrl =`${productUrl}/${updateId}`;

   let updateObj= { 
         title:titleControl.value ,
         image:imageControl.value ,
         description:descriptionControl.value ,
         price:priceControl.value 
         
     }

     try{ 
           let response = await fetch(updateUrl,{ 
                    method:'PATCH' ,
                    headers:{ 
                         'Content-Type':'application/json',
                            Auth:'Get token from'
                    }  ,
                     body: JSON.stringify(updateObj)         
              })

           if(!response.ok){ 
                 throw new Error(response);
           }  
              await response.json();
             
               updateCard(updateObj);
 
     }catch(err){ 
             snackbar(err,'error'); 
     }

}


function updateCard(updateObj){ 
       let updateid=  localStorage.getItem('editId');
       let div = document.getElementById(updateid);
        div.innerHTML= `<div class="card productCard h-100">
                                <div class="card-header bg-primary" data-toggle="tooltip" data-placement="top" title="${updateObj.title}">
                                     <h4 class="text-warning">${updateObj.title}</h4>
                                </div>
                                <div class="card-body">
                                     <figure>
                                         <img src="${updateObj.image}" alt="">
                                        <figcaption>
                                               <h4 class="badge badge-warning mt-4">${updateObj.price}$</h4>
                                               <h5>Description</h5>
                                                  <p>${updateObj.description}</p>
                                        </figcaption>
                                     </figure>
                                </div>
                                <div class="card-footer d-flex justify-content-between">
                                   <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                   <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-warning"></i>

                                </div>
                            </div>`
        
          addProduct.classList.remove('d-none');
          updateProduct.classList.add('d-none');
        
          div.scrollIntoView({block:'center', behavior:'smooth'})
          productForm.reset();
          snackbar('updated successfully..', 'success'); 
          
}

productForm.addEventListener('submit', onSubmit);

updateProduct.addEventListener('click', onUpdate);









