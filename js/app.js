const cl = console.log;

function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    });
}

function FetchProductId() {
    setTimeout(() => {
        let success = Math.random() >= 0.5;
        if (success) {
            let id = crypto.randomUUID();
            cl(id);
            FetchProductByID(id)
        } else {
            let err = "Error while Fetching ID";
            cl(err);
        }
    }, 1000);
}

function FetchProductByID(prodID) {
    setTimeout(() => {
        let success = Math.random()>= 0.5;
        if (success) {
            let ProdObj = {
                name: "Samsung",
                price: 25000,
                id: prodID
            }
            cl(ProdObj);
            FetchProductReviews(ProdObj);
        } else {
            let err = "Error while Fingding the Product";
            cl(err);
        }
    }, 800);
}

function FetchProductReviews(Obj) {
    setTimeout(() => {
        let success = Math.random() >= 0.5;
        if (success) {
            let Reviews = [
                "Vey Good Product", "Recomended to all"
            ]
            let newObj = {
                ...Obj,
                review : Reviews
            }
            cl(newObj);
            templating();
        }else{
            let err = "Error While Finding Product Reviews";
            cl(err);
        }
    }, 700);
}

function templating(){
    cl("UI Done");
}


FetchProductId();