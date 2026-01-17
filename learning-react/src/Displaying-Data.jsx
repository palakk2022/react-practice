
const user={
  name: "Pankaj",
  age: 24,
  city: "Bangalore",
  imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI9lRck6miglY0SZF_BZ_sK829yiNskgYRUg&s"
};

export default function UserData() {
  return(
    <div className="data-card">
      <h1>User Information after logged in </h1>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>City: {user.city}</p>
      <img src={user.imageUrl} alt="User Image"
      style={{ width: "100px", height: "100px", borderRadius: "50%" }}></img>
    </div>
  )
}
