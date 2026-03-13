let posts = JSON.parse(localStorage.getItem("posts")) || [];

//save user
function saveUser(){
let username = document.getElementById("username").value;
localStorage.setItem("user",username);
document.getElementById("displayUser").innerText = "Welcome" + username;
}

//Add Post
function addPost(){

let text = document.getElementById("postText").value;

let post = {
text:text,
likes:0,
comments:[]    
};

posts.push(post);

localStorage.setItem("posts", JSON.stringify(posts));

displayPosts();
}

//Display Posts
function displayPosts(){
 
let postArea = document.getElementById("posts");
postArea.innerHTML="";

posts.forEach((p,index) =>{

postArea.innerHTML += `
<div class="post">
<p>${p.text}</p>

<button onclick="likePost(${index})"> (${p.likes})</button>
<br><br>

<input type="text" id="comment${index}" placeholder="write comment">
<button onclick="addComment(${index})">Comment</button>

<div id="comments${index}">
${p.comments.map(c=>"<p>"+c+"</p>").join("")}    
</div>

</div>
`;
});
}
//like Post
function likePost(index){
posts[index].likes++;
localStorage.setItem("posts", JSON.stringify(posts));
displayPosts();    
}

//Add Comment
function addComment(index){

let comment = document.getElementById("comment"+index).value;

posts[index].comments.push(comment);

localStorage.setItem("posts",JSON.stringify(posts));

displayPosts();
}
displayPosts();
