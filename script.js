function OnPublishPost(){
    const name_re = /^[\p{L}\p{N} .,'`&()\-]{1,100}$/u;
    const content_re = /^[\p{L}\p{N}\s.,'`&()\-]{1,5000}$/u;

    name = document.getElementById("blogName").value;
    content = document.getElementById("blogContent").value;

    if(name === "" || content === ""){
        alert("Please fill in all fields before publishing.");
        return;
    }

    if(!name_re.test(name)){
        alert("Blog name must be 1-100 characters long and contain only letters, numbers, spaces, and these symbols: . , ' ` & ( ) -");
        return;
    }
    
    if(!content_re.test(content)){
        alert("Blog content must contain only letters, numbers, spaces, and these symbols: . , ' ` & ( ) -");
        return;
    }
    
    localStorage.setItem("blogName", name);
    localStorage.setItem("blogContent", content);
    alert("Post published!");
}

function LoadPost(){
    name = localStorage.getItem("blogName");
    content = localStorage.getItem("blogContent");

    if(name !== null && content !== null){
        document.getElementById("blogName").textContent = name;
        document.getElementById("blogContent").textContent = content;
    }
}

function ClearPost(){
    localStorage.removeItem("blogName");
    localStorage.removeItem("blogContent");
    document.getElementById("blogName").textContent = "";
    document.getElementById("blogContent").textContent = "";
    alert("Post cleared!");
}