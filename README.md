## Group Members

| Name | Registration Number |
|---|---|
| Muhammad Awais | 70181441 |
| Sidra Azhar | 70180815 |
| Noreen Nasir | 70180385 |

---

# PrintPIN

Print it. Then it's gone.

PrintPIN lets you send a file to a print shop with a 4-digit PIN. You don't have to share your phone number, and the file is deleted after it is used.

## Why I made it

When I go to a print shop, I have to send my CNIC or documents on WhatsApp and give my number. The file then stays on the shop's computer. I wanted a way to share a file without leaving my data behind.

## How it works

1. Upload your file and choose the print settings.
2. You get a 4-digit PIN.
3. Tell the PIN to the shop.
4. The shop enters the PIN and prints the file.
5. The file is deleted from the server.

## Features

- Upload up to 5 files per PIN
- Four job types: Document, ID card (CNIC), Photos, Share
- Print settings: colour or B&W, 1-sided or 2-sided, copies, paper size
- CNIC front and back are put on one A4 page automatically
- The PIN expires after 10 minutes, 30 minutes or 1 hour
- Each PIN works only once
- On a computer the shop can only print. On a mobile it can print or save.
- After 5 wrong PINs, that device is blocked for 10 minutes

## Tech used

- HTML, CSS and JavaScript
- Node.js functions on Vercel
- Upstash Redis for storage

## Project files

```
index.html       the whole website
package.json
api/
  _redis.js      connects to Redis
  upload.js      saves the files and creates the PIN
  download.js    checks the PIN and returns the files
```

## Data structure concepts

- **Hash map:** Redis keys like `pin:1234` find a job from its PIN in O(1)
- **Unique PINs:** `SET NX` saves a PIN only if it is not already used
- **Expiry:** every key has a time limit and removes itself
- **Pop operation:** `GETDEL` reads and deletes in one step, so the PIN works once
- **Counter:** `INCR` counts wrong PIN attempts
- **Array:** the list of files in one job
- **2D grid:** the CNIC page is drawn on a pixel canvas

These structures come from Redis and JavaScript. I did not write them by hand in this version.

## Limits

- 5 files per PIN
- About 650 KB per file
- 4 digits means only 10,000 PINs

## How to run

1. Upload the project to GitHub.
2. Import it in Vercel and deploy.
3. In Vercel, open Storage, add Upstash Redis and connect it to the project.
4. Redeploy.
5. Open the `.vercel.app` link.

## Known problems

- No queue. The job goes to the shop as soon as the PIN is entered.
- A 4-digit PIN can be guessed, so it depends on the 5-attempt limit and the short expiry.
- Larger files need a different storage, like Vercel Blob.
- The shop sets the number of copies in the print window.

## Author

Muhammad Awais-Noreen Nasir-Sidra Azhar
