// 1) البيانات: كل وصفة عبارة عن Object. زود براحتك.
//    للصورة الحقيقية خلي image: "url('صورتك.jpg')"
const recipes = [
  {
    title: "Teriyaki Chicken Bowl", desc: "Sweet and savory chicken over rice with vegetables",
    level: "Easy", cuisine: "Asian", rating: 4.7, reviews: 367, prep: "15 min", cook: "20 min", servings: "2 people",
    image: "linear-gradient(160deg,#92400e,#f59e0b 55%,#16a34a)",
    ingredients: ["400g chicken thighs, sliced", "1/2 cup teriyaki sauce", "2 cups cooked rice", "1 broccoli head, florets", "1 carrot, julienned", "Sesame seeds", "Green onions, sliced", "1 tablespoon sesame oil"],
    steps: ["Slice the chicken and marinate in teriyaki sauce.", "Heat sesame oil in a pan over medium-high heat.", "Cook chicken 6–8 minutes until golden.", "Steam broccoli and carrot until tender.", "Serve over rice and top with sesame seeds and onions."],
    nutrition: ["Calories: 520 kcal", "Protein: 34 g", "Carbs: 58 g", "Fat: 16 g", "Fiber: 5 g"],
    tips: ["Use chicken thighs for juicier meat.", "Don't overcrowd the pan.", "Toast the sesame seeds first."]
  },
  {
    title: "Classic Margherita Pizza", desc: "Thin crust with fresh mozzarella, tomato and basil",
    level: "Medium", cuisine: "Italian", rating: 4.9, reviews: 812, prep: "30 min", cook: "12 min", servings: "4 people",
    image: "linear-gradient(160deg,#7f1d1d,#ef4444 55%,#facc15)",
    ingredients: ["500g pizza dough", "1 cup tomato sauce", "250g fresh mozzarella", "Fresh basil leaves", "2 tablespoons olive oil", "Pinch of salt"],
    steps: ["Preheat the oven to the highest temperature.", "Stretch the dough into a thin round.", "Spread sauce and add torn mozzarella.", "Bake 10–12 minutes until the crust blisters.", "Top with basil and olive oil."],
    nutrition: ["Calories: 610 kcal", "Protein: 26 g", "Carbs: 72 g", "Fat: 22 g", "Fiber: 4 g"],
    tips: ["Use a preheated pizza stone or tray.", "Pat the mozzarella dry first.", "Add basil after baking."]
  },
  {
    title: "Avocado Quinoa Salad", desc: "Fresh, light and protein-packed lunch in 10 minutes",
    level: "Easy", cuisine: "Healthy", rating: 4.5, reviews: 190, prep: "10 min", cook: "15 min", servings: "2 people",
    image: "linear-gradient(160deg,#14532d,#22c55e 55%,#fde047)",
    ingredients: ["1 cup quinoa", "1 ripe avocado, diced", "1 cup cherry tomatoes, halved", "1 cucumber, diced", "Juice of 1 lemon", "2 tablespoons olive oil"],
    steps: ["Rinse and cook the quinoa, then cool.", "Chop the vegetables and avocado.", "Whisk lemon juice and olive oil.", "Toss everything together and season."],
    nutrition: ["Calories: 380 kcal", "Protein: 11 g", "Carbs: 42 g", "Fat: 19 g", "Fiber: 9 g"],
    tips: ["Add avocado last so it stays green.", "Toast the quinoa before boiling for more flavor."]
  }
];

let current = 0;          // رقم الوصفة الحالية
let activeTab = "ingredients";
const box = document.getElementById("recipe");

const tabs = [
  { key: "ingredients", label: "Ingredients",  icon: "bi-list-check" },
  { key: "steps",       label: "Instructions", icon: "bi-book-fill" },
  { key: "nutrition",   label: "Nutrition",    icon: "bi-pie-chart-fill" },
  { key: "tips",        label: "Chef's Tips",  icon: "bi-lightbulb-fill" }
];

// 2) دالة الرسم: بتبني الـ HTML من الوصفة الحالية وتحطه في الـ div
function render() {
  const r = recipes[current];
  const items = (activeTab === "ingredients" ? r.ingredients
               : activeTab === "steps" ? r.steps
               : activeTab === "nutrition" ? r.nutrition : r.tips);

  box.innerHTML = `
    <div class="row g-0">
      <div class="col-lg-5">
        <div class="recipe-img" style="background-image:${r.image}">
          <div class="rating"><i class="bi bi-star-fill text-warning"></i> <strong>${r.rating}</strong> <span class="text-muted">(${r.reviews} reviews)</span></div>
          <div class="stats">
            <div><i class="bi bi-clock-fill text-warning"></i><small>Prep Time</small><strong>${r.prep}</strong></div>
            <div><i class="bi bi-fire text-danger"></i><small>Cook Time</small><strong>${r.cook}</strong></div>
            <div><i class="bi bi-people-fill text-primary"></i><small>Servings</small><strong>${r.servings}</strong></div>
          </div>
        </div>
      </div>

      <div class="col-lg-7 p-4 p-lg-5">
        <div class="d-flex gap-2 mb-2">
          <span class="tag easy">${r.level}</span><span class="tag cuisine">${r.cuisine}</span>
        </div>
        <div class="d-flex justify-content-between align-items-start gap-3">
          <div>
            <h1 class="fw-bold mb-1">${r.title}</h1>
            <p class="text-secondary fs-5">${r.desc}</p>
          </div>
          <div class="d-flex gap-2">
            <button class="icon-btn"><i class="bi bi-bookmark-fill"></i></button>
            <button class="icon-btn"><i class="bi bi-share-fill"></i></button>
          </div>
        </div>

        <div class="tabs my-4">
          ${tabs.map(t => `<button class="tab-btn ${t.key === activeTab ? "active" : ""}" data-tab="${t.key}">
            <i class="bi ${t.icon}"></i> ${t.label}</button>`).join("")}
        </div>

        <div class="panel">
          <${activeTab === "tips" ? 'ul class="tips"' : "ol"}>
            ${items.map(x => `<li>${x}</li>`).join("")}
          </${activeTab === "tips" ? "ul" : "ol"}>
        </div>

        <hr class="mt-4 mb-0">
        <button id="nextBtn" class="btn btn-next mt-4"><i class="bi bi-arrow-repeat me-2"></i>Try Another Recipe</button>
      </div>
    </div>`;
}

// 3) الأحداث: بنستخدم event delegation لأن الـ HTML بيتعمل من جديد كل مرة
box.addEventListener("click", e => {
  const tab = e.target.closest(".tab-btn");
  if (tab) { activeTab = tab.dataset.tab; render(); return; }

  if (e.target.closest("#nextBtn")) {
    box.classList.add("out");                    // fade out
    setTimeout(() => {
      current = (current + 1) % recipes.length;  // الوصفة اللي بعدها (ولو آخر واحدة يرجع للأولى)
      activeTab = "ingredients";
      render();
      box.classList.remove("out");               // fade in
    }, 250);
  }
});

render();