


var product = [{ name: "Primo Meal", det: "Steak, grilled minced meat wrapped in caul fat,", level: "hard", type: "meal", rev: "4.1", prep: "20", cook: "10", serve: "2",info:"500g chicken breast, sliced",infa:"2 bell peppers, sliced" ,inf:"Mix soy sauce, oyster sauce, and sesame oil for the sauce." ,in:"Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",cal:"750 kcal" ,protein:"30g",carb:"322g" ,fat:"11g" ,fab:"1g",sod:"1000mg",tip:"Don't oversoak noodles or they'll be mushy",tip2:"Cook on high heat for authentic wok flavor",img:"ig/imgi_2_photo-1546069901-eacef0df6022.jpg" },
{ name: "Half Shish", det: "Shish tawook pieces with grilled vegetables", level: "medium", type: "seafood", rev: "4.4", prep: "30", cook: "20", serve: "3",info:"2 bell peppers, sliced",infa:"500g chicken breast, sliced",info:"500g chicken breast, sliced",infa:"2 bell peppers, sliced" ,inf:"Add more oil if needed. Stir-fry garlic and ginger for 30 seconds" ,in:"Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",cal:"400 kcal",protein:"20g",carb:"400g",fat:"15g",fab:"5g",sod:"1050mg",tip:"Balance sweet, sour, and salty flavors",tip2:"Don't oversoak noodles or they'll be mushy",img:"ig/imgi_2_photo-1546793665-c74683f339c1.jpg"  },
{ name: "Half Loaf Meal ", det: "kofta pieces, 2 shish pieces with grilled vegetables,", level: "easy", type: "chicken", rev: "4.0", prep: "10", cook: "5", serve: "1",info:"2 carrots, julienned",infa:"1 broccoli head, florets",info:"500g chicken breast, sliced",infa:"2 bell peppers, sliced" ,inf:"Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes" ,in:"Serve immediately over steamed rice or noodles",cal:"1500 kcal",protein:"100g",carb:"680g",fat:"16g",fab:"8g",sod:"1460mg",tip:"Prepare g to cookDon't oversoak noodles or  be mushy",tip2:"Cook on high heat for authentic wok flavorBalance sweet, sour, and salty flavors" ,img:"ig/imgi_2_photo-1546793665-c74683f339c1.jpg"  },
{ name: "Taamia Roll", det: "Saj bread wrapped with fried falafel filling, ", level: "easy", type: "vegetables",rev: "5.0", prep: "60", cook: "45", serve: "6" ,info:"3 tablespoons soy sauce",infa:"2 tablespoons oyster sauce",info:"500g chicken breast, sliced",infa:"2 bell peppers, sliced" ,inf:"Heat wok over high heat. Scramble eggs and set aside" ,in:"Quick and healthy stir-fry with colorful vegetables",cal:"600 kcal",protein:"45g",carb:"522g" ,fat:"50g",fab:"4g",sod:"2500mg",tip:"Prepare all ingredients k",tip2:"Cook on high heat for authentic wok flavor",img:"ig/imgi_2_photo-1574894709920-11b28e7367e3.jpg" },
{ name: "Quarter Chicken Meal", det: "Quarter grilled chicken served with vermicelli rice", level: "meduim", type: "meals", rev: "4.9", prep: "45", cook: "35", serve: "5",info:"1 tablespoon sesame oil",infa:"2 cloves garlic, minced",info:"500g chicken breast, sliced",infa:"2 bell peppers, sliced" ,inf:"Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes" ,in:"Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes",cal:"890 kcal",protein:"55g",carb:"400g",fat:"31g",fab:"10g",sod:"1855mg",tip:"Don't oversoak noodles or they'll be mushy",tip2:"Prepare all ingredients before st",img:"ig/imgi_2_photo-1574894709920-11b28e7367e3.jpg"  },



]


var btn = document.getElementById("btn")
var foods = document.getElementById("foods")
var food = document.getElementById("food")
var ingred = document.getElementById("ingred")



btn.addEventListener("click", function () {
    var random = Math.floor(Math.random() * product.length)






    for (var i = 0; i < product.length; i++) {
        document.getElementById("foods").innerHTML = ` <div class="header">
                            <div class="pb-6">
                                <span id="food-sp6" class="fs-sm me-5 p-1 ps-3 pe-3 rounded-7 bg-sp1 fg-black">${product[random].level}</span>
                                <span id="food-sp7" class="fs-sm me-5 p-1 ps-3 pe-3 rounded-7 bg-sp2 fg-black">${product[random].type}</span>
                            </div>
                            <div class="d-flex flex-wrap justify-content-between pb-5">
                                <div>
                                    <h2 id="food-h1" class="fg-black fw-bold">${product[random].name}</h2>
                                    <p id="food-p4" class="fg-black fw-light ps-5">${product[random].det}
                                    </p>
                                </div>
                                <div>
                                    <i class="fs-lg bg-i p-4 me-2 fa-solid fa-bookmark fg-i2"></i>
                                    <i class="fs-lg bg-i p-4 ms-1 fa-solid fa-share-nodes fg-i2"></i>

                                </div>
                            </div>
                            <nav>
                            <div class="nav nav-tabs " id="nav-tab2" role="tablist">
                                <button class="nav-link active mx-5" id="nav-Ingredients-tab2" data-bs-toggle="tab"
                                    data-bs-target="#nav-Ingredients2" type="button" role="tab"
                                    aria-controls="nav-Ingredients2" aria-selected="true">Ingredients</button>
                                <button class="nav-link mx-5" id="nav-Instructions-tab2" data-bs-toggle="tab"
                                    data-bs-target="#nav-Instructions2" type="button" role="tab"
                                    aria-controls="nav-Instructions2" aria-selected="false">Instructions</button>
                                <button class="nav-link  mx-5" id="nav-Nutrition-tab2" data-bs-toggle="tab"
                                    data-bs-target="#nav-Nutrition2" type="button" role="tab"
                                    aria-controls="nav-Nutrition2" aria-selected="false">Nutrition</button>
                                <button class="nav-link  mx-5" id="nav-Chef's Tips-tab2" data-bs-toggle="tab"
                                    data-bs-target="#nav-chef" type="button" role="tab" aria-controls="nav-chef"
                                    aria-selected="false">Chef's Tips</button>
                            </div>
                        </nav>
                        <div class="tab-content" id="nav-tabContent">
                            <div class="tab-pane show active" id="nav-Ingredients2" role="tabpanel"
                                aria-labelledby="nav-Ingredients-tab2" tabindex="0">

                                <div id="ingred" class="bg-d mt-5 ppt-5 pb-5 mb-5">

                                    <ul class="fg-secondary fs-lg   p-8">
                                        <li class="d-flex pb-3 pt-3 flex-wrap">
                                            <div class="u p-2 pe-4 ps-4 fs-md rounded-circle  fg-white">1</div>
                                            <span class="ps-5">
                                                ${product[random].info}</span>
                                        </li>


                                        <li class="d-flex pb-3 pt-3 flex-wrap">
                                            <div class="u p-2 pe-4 ps-4 fs-md rounded-circle  fg-white">2</div>
                                            <span class="ps-5">
                                                ${product[random].infa}</span>
                                        </li>



                                        <li class="d-flex pb-3 pt-3 flex-wrap">
                                            <div class="u p-2 pe-4 ps-4 fs-md rounded-circle  fg-white">3</div>
                                            <span class="ps-5">
                                                ${product[random].info}</span>
                                        </li>



                                        <li class="d-flex pb-3 pt-3 flex-wrap">
                                            <div class="u p-2 pe-4 ps-4 fs-md rounded-circle  fg-white">4</div>
                                            <span class="ps-5">
                                                ${product[random].infa}</span>
                                        </li>



                                        <li class="d-flex pb-3 pt-3 flex-wrap">
                                            <div class="u p-2 pe-4 ps-4 fs-md rounded-circle  fg-white">5</div>
                                            <span class="ps-5">
                                                ${product[random].info}</span>
                                        </li>


                                        <li class="d-flex pb-3 pt-3 flex-wrap">
                                            <div class="u p-2 pe-4 ps-4 fs-md rounded-circle  fg-white">6</div>
                                            <span class="ps-5">
                                                ${product[random].infa}</span>
                                        </li>


                                        <li class="d-flex pb-3 pt-3 flex-wrap">
                                            <div class="u p-2 pe-4 ps-4 fs-md rounded-circle  fg-white">7</div>
                                            <span class="ps-5">
                                                ${product[random].info}</span>
                                        </li>




                                        <li class="d-flex pb-3 pt-3 flex-wrap">
                                            <div class="u p-2 pe-4 ps-4 fs-md rounded-circle  fg-white">8</div>
                                            <span class="ps-5">
                                               ${product[random].infa}
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div class="tab-pane" id="nav-Instructions2" role="tabpanel"
                                aria-labelledby="nav-Instructions-tab2" tabindex="0">
                                <div>

                                    <div class="instruction pt-6 pb-6">
                                        <div class="d-flex flex-wrap pt-5 pb-3">
                                            <div class="p-6 ps-7 pe-7 u rounded-7 col-1 ">1</div>
                                            <div class="col-11">
                                                <p class="fg-black ps-4">Heat oil in a large pot. Sauté onion until
                                                 ${product[random].inf}</p>
                                            </div>

                                        </div>


                                        <div class="d-flex flex-wrap pt-5 pb-3">
                                            <div class="p-6 ps-7 pe-7 u rounded-7 col-1 ">2</div>
                                            <div class="col-11">
                                                <p class="fg-black ps-4">Heat oil in a large pot. Sauté onion until
                                                    ${product[random].in}</p>
                                            </div>

                                        </div>


                                        <div class="d-flex flex-wrap pt-5 pb-3">
                                            <div class="p-6 ps-7 pe-7 u rounded-7 col-1 ">3</div>
                                            <div class="col-11">
                                                <p class="fg-black ps-4">Heat oil in a large pot. Sauté onion until
                                                    ${product[random].inf}</p>
                                            </div>

                                        </div>


                                        <div class="d-flex flex-wrap pt-5 pb-3">
                                            <div class="p-6 ps-7 pe-7 u rounded-7 col-1 ">4</div>
                                            <div class="col-11">
                                                <p class="fg-black ps-4">Heat oil in a large pot. Sauté onion until
                                                    ${product[random].in}</p>
                                            </div>

                                        </div>



                                        <div class="d-flex flex-wrap pt-5 pb-3">
                                            <div class="p-6 ps-7 pe-7 u rounded-7 col-1 ">5</div>
                                            <div class="col-11">
                                                <p class="fg-black ps-4">Heat oil in a large pot. Sauté onion until
                                                   ${product[random].inf}</p>
                                            </div>

                                        </div>



                                        <div class="d-flex flex-wrap pt-5 pb-3">
                                            <div class="p-6 ps-7 pe-7 u rounded-7 col-1 ">6</div>
                                            <div class="col-11">
                                                <p class="fg-black ps-4">Heat oil in a large pot. Sauté onion until
                                                    ${product[random].in}</p>
                                            </div>

                                        </div>

                                    </div>

                                </div>
                            </div>
                            <div class="tab-pane" id="nav-Nutrition2" role="tabpanel"
                                aria-labelledby="nav-Nutrition-tab2" tabindex="0">
                                <div class="container">
                                    <div class="row">
                                        <div class="col-6">
                                            <div class="inner pb-5 pt-5 ">
                                                <div class="d-flex flex-wrap justify-content-between fg-black pt-4">
                                                    <div
                                                        class="d-flex flex-wrap align-content-center align-items-center">
                                                        <i class="fa-solid fa-fire p-3 pt-4 pb-4 rounded-4  u "></i>
                                                        <h2 class="ps-4 pt-1 fs-md fw-bold">Calories</h2>
                                                    </div>
                                                    <div class="d-flex align-items-center">
                                                        <span class="fw-bold fs-md">${product[random].cal}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-6">
                                            <div class="inner pb-5 pt-5">
                                                <div class="d-flex flex-wrap justify-content-between fg-black pt-4">
                                                    <div
                                                        class="d-flex flex-wrap align-content-center align-items-center">
                                                        <i
                                                            class="fa-solid fa-dumbbell p-3 pt-4 pb-4 rounded-4  bg-primary fg-primary "></i>
                                                        <h2 class="ps-4 pt-1 fs-md fw-bold">Protein</h2>
                                                    </div>
                                                    <div class="d-flex align-items-center">
                                                        <span class="fw-bold fs-md">${product[random].protein}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        <div class="col-6">
                                            <div class="inner pb-5 pt-5">
                                                <div class="d-flex flex-wrap justify-content-between fg-black pt-4">
                                                    <div
                                                        class="d-flex flex-wrap align-content-center align-items-center">
                                                        <i
                                                            class="fa-solid fa-wheat-awn p-3 pt-4 pb-4 rounded-4  bg-warning fg-warning "></i>
                                                        <h2 class="ps-4 pt-1 fs-md fw-bold">Carbohydrates</h2>
                                                    </div>
                                                    <div class="d-flex align-items-center">
                                                        <span class="fw-bold fs-md">${product[random].carb}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-6">
                                            <div class="inner pb-5 pt-5">
                                                <div class="d-flex flex-wrap justify-content-between fg-black pt-4">
                                                    <div
                                                        class="d-flex flex-wrap align-content-center align-items-center">
                                                        <i class="fa-solid fa-droplet p-3 pt-4 pb-4 rounded-4  u "></i>
                                                        <h2 class="ps-4 pt-1 fs-md fw-bold">Fat</h2>
                                                    </div>
                                                    <div class="d-flex align-items-center">
                                                        <span class="fw-bold fs-md">${product[random].fat}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        <div class="col-6">
                                            <div class="inner pb-5 pt-5">
                                                <div class="d-flex flex-wrap justify-content-between fg-black pt-4">
                                                    <div
                                                        class="d-flex flex-wrap align-content-center align-items-center">
                                                        <i
                                                            class="fa-solid fa-seedling p-3 pt-4 pb-4 rounded-4  bg-success fg-success "></i>
                                                        <h2 class="ps-4 pt-1 fs-md fw-bold">Fiber</h2>
                                                    </div>
                                                    <div class="d-flex align-items-center">
                                                        <span class="fw-bold fs-md">${product[random].fab}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        <div class="col-6">
                                            <div class="inner pb-5 pt-5">
                                                <div class="d-flex flex-wrap justify-content-between fg-black pt-4">
                                                    <div
                                                        class="d-flex flex-wrap align-content-center align-items-center">
                                                        <i class="fa-solid fa-cube p-3 pt-4 pb-4 rounded-4  u "></i>
                                                        <h2 class="ps-4 pt-1 fs-md fw-bold">Sodium</h2>
                                                    </div>
                                                    <div class="d-flex align-items-center">
                                                        <span class="fw-bold fs-md">${product[random].sod}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>



                                    </div>
                                </div>
                            </div>
                            <div class="tab-pane" id="nav-chef" role="tabpanel" aria-labelledby="nav-Chef's Tips-tab2"
                                tabindex="0">


                                <div class="d-flex flex-wrap mt-3 p-5 dd  rounded-start-9">
                                    <div class="pe-5" >
                                        <i class="fa-solid fs-xs fa-check fg-white p-3 u2 rounded-circle"></i>
                                    </div>
                                    <div>
                                        <p class="fg-black">${product[random].tip}</p>
                                    </div>
                                </div>



                                 <div class="d-flex flex-wrap mt-3 p-5 dd  rounded-start-9">
                                    <div class="pe-5" >
                                        <i class="fa-solid fs-xs fa-check fg-white p-3 u2 rounded-circle"></i>
                                    </div>
                                    <div>
                                        <p class="fg-black">${product[random].tip2}</p>
                                    </div>
                                </div>



                                 <div class="d-flex flex-wrap mt-3 p-5 dd  rounded-start-9">
                                    <div class="pe-5" >
                                        <i class="fa-solid fs-xs fa-check fg-white p-3 u2 rounded-circle"></i>
                                    </div>
                                    <div>
                                        <p class="fg-black">${product[random].tip}</p>
                                    </div>
                                </div>




                                 <div class="d-flex flex-wrap mt-3 p-5 dd mb-3  rounded-start-9">
                                    <div class="pe-5" >
                                        <i class="fa-solid fs-xs fa-check fg-white p-3 u2 rounded-circle"></i>
                                    </div>
                                    <div>
                                        <p class="fg-black">${product[random].tip2}</p>
                                    </div>
                                </div>



                            </div>
                        </div>

                       

`

        document.getElementById("food").innerHTML = ` <img id="food-img" class="w-100 x  " src="${product[random].img}" alt="">
                    <span id="food-sp1" class="position-absolute sp  p-3 pe-4 ps-4  fg-black bg-white rounded-9"><i
                            class="pe-1 me-1 fa-solid fg-warning fa-star"></i>4.7
                        <span id="food-sp2" class="ps-2 fs-sm fw-lighter">${product[random].rev}</span></span>


                    <div class="container img position-absolute w-75 ">
                        <div class="row bg-white rounded-8 ps-5 pb-7 pt-7 fg-black">
                            <div class="col-4">
                                <div class="text-center">
                                    <i class="fs-xl fa-solid fa-clock"></i>
                                    <p id="food-p1" class="m-0 fg-secondary">Prep Time</p>
                                    <span id="food-sp3">${product[random].prep}</span>
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="text-center">
                                    <i class="fs-xl fa-solid fa-fire-burner"></i>
                                    <p id="food-p2" class="m-0 fg-secondary">Cook Time</p>
                                    <span id="food-sp4">${product[random].cook} min</span>
                                </div>
                            </div>

                            <div class="col-4">
                                <div class="text-center">
                                    <i class="fs-xl fa-solid fa-users"></i>
                                    <p id="food-p3" class="m-0 fg-secondary">Servings</p>
                                    <span id="food-sp5">${product[random].serve} people</span>
                                </div>
                            </div>

                        </div>`



       


    }




















})
