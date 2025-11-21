async function GetPost()
{
    let response = await fetch("https://jsonplaceholder.typicode.com/posts")
    let data = await response.json();
    return data.sort((a,b)=>b.title.length-a.title.length);
}
async function GetComments()
{
  let response = await fetch("https://jsonplaceholder.typicode.com/comments");
  let data = await response.json();
  return data.sort((a,b)=>a.name.localeCompare(b.name));
}
async function GetUsers()
{
  let response= await fetch("https://jsonplaceholder.typicode.com/users")
  let data = await response.json();
    return data.map(user=>({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
    }))
}
async function GetTodos()
{
    let response = await fetch('https://jsonplaceholder.typicode.com/todos');
    let data = await response.json();
    return data.filter(todos => !todos.completed);
}
(async () => {
    console.log(await GetPost());
    console.log(await GetComments());
    console.log(await GetUsers());
    console.log(await GetTodos());
})();