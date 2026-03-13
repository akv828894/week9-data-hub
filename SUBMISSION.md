# Week 9 Submission Checklist

## Before Recording

- Run `npm install`
- Run `npm run dev`
- Open Postman or Thunder Client
- Keep this project folder and your API responses ready on screen

## Required Submission Items

- GitHub repository with the full code
- `Prompts.md`
- 3-minute demo video
- Google Form submission

## GitHub Push

- Create an empty GitHub repository named `week9-data-hub`
- The local `origin` remote already points to `https://github.com/akv828894/week9-data-hub.git`
- Push with `git push -u origin main`

## Demo Proof Points

- Show the server running on port `5000`
- Import `The-Data-Hub.postman_collection.json` if you want the requests ready-made
- Create a post with `POST /posts`
- Show the saved post with `GET /posts`
- Delete the same post with `DELETE /posts/:id`
- Show the updated empty list with `GET /posts`
- Show `POST /login` returning a mock token
- Mention that the API uses a custom logger middleware and in-memory array storage

## Final Check

- Do not commit `node_modules`
- Do not commit `.npm-cache`
- Make sure the repository includes `README.md` and `Prompts.md`
