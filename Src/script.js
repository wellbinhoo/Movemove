class Login {
    
    handleChange(name){
     const element = document.getElementById(name) 
     const small = document.getElementById(name + "_small"); 
     const value = element.value
     console.log(value)
     if(name == 'email'){
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
         if(!regex.test(value)){
            small.style.display = "block"
        }else{
            small.style.display = "none"
        }
        
     }else if(name == 'password'){
        if(value.length >= 10){
            small.style.display = "block"
        }else{
            small.style.display = "none"
        }
     }
    }

}



const _l = new Login ();