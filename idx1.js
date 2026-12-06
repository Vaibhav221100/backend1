require('dotenv').config()
const express=require('express')
const app=express()
const port=3000
const githubData={
  "login": "Vaibhav221100",
  "id": 231031734,
  "node_id": "U_kgDODcVDtg",
  "avatar_url": "https://avatars.githubusercontent.com/u/231031734?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Vaibhav221100",
  "html_url": "https://github.com/Vaibhav221100",
  "followers_url": "https://api.github.com/users/Vaibhav221100/followers",
  "following_url": "https://api.github.com/users/Vaibhav221100/following{/other_user}",
  "gists_url": "https://api.github.com/users/Vaibhav221100/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Vaibhav221100/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Vaibhav221100/subscriptions",
  "organizations_url": "https://api.github.com/users/Vaibhav221100/orgs",
  "repos_url": "https://api.github.com/users/Vaibhav221100/repos",
  "events_url": "https://api.github.com/users/Vaibhav221100/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Vaibhav221100/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 4,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2025-09-08T13:24:23Z",
  "updated_at": "2026-12-05T06:41:03Z"
}
app.get('/login',(req,res)=>{
    res.send("helloo vaibhav")
})
app.listen(process.env.PORT,()=>{
    console.log(`chal raha h theek se ${port} is vale port par`)
})
app.get('/github',(req,res)=>{
    res.json(githubData)
})