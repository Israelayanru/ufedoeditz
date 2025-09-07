function sendMail(){
    var params = {
        from_name : document.getElementById("full_name").value,
        email_id : document.getElementById("email_id").value,
        message : document.getElementById("message").value
    }
    emailjs.send("ufedoojoidoko@gmail.com", "template_lrxbu1j", params).then(function (res){
        alert("success! " + res.status)
    })
}