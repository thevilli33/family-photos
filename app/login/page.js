export default async function Login({ searchParams }) {
  const { error } = await searchParams
  return (
    <form className="login" method="post" action="/api/login">
      <h1>Family Photos</h1>
      <p>Enter the family password to continue.</p>
      <input type="password" name="password" placeholder="Password" autoFocus required />
      <button type="submit">Enter</button>
      {error && <p className="err">That password wasn't right. Try again.</p>}
    </form>
  )
}
