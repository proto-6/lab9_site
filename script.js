function OnPublishPost(){
    name = document.getElementById("blogName").value;
    content = document.getElementById("blogContent").value;

    if(name === "" || content === ""){
        alert("Please fill in all fields before publishing.");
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