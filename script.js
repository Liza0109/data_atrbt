let button = document.querySelectorAll(".flowers_block button")
button.forEach(function(btn){
    btn.addEventListener("click",function(e){
        let block = e.target.closest(".flowers_block");
        let name = block.dataset.name;
        let price = Number(block.dataset.price);

        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push({name,price });

        localStorage.setItem("cart", JSON.stringify(cart));

        let total = 0;

        cart.forEach(function(item){
            total += item.price
        })
        console.log("Total:", total)
    })
})