Requirements
🎯 Display all posts on the page, with an option to sort them in ascending or descending order.✅
🎯 Create a SQL schema for a posts table and a comments table, with the comments being connected to the posts table with a foreign key.✅
Please submit your database schema, as is mentioned in the submission instructions.
🎯 Create a delete button on posts that allows users to delete the post from the database.✅
🎯 Create a form which saves comments to a dedicated comments table, with the comments being connected to the posts table with a foreign key.✅
🎯 Allow users to comment on individual posts in their dynamic routes. Comments should be associated with posts, and have a dynamic route (e.g. /posts/:postid).✅
🎯 Add a redirect when a user creates a post to redirect them to the posts page. ✅

Reflection
Please also provide an assignment reflection in your project README.md file.

Required
🎯 What requirements did you achieve?
🎯 Were there any requirements or goals that you were unable to achieve?
🎯 If so, what was it that you found difficult about these tasks?
Optional
🏹 Feel free to add any other reflections you would like to share about your submission, for example:

Requesting feedback about a specific part of your submission.
What useful external sources helped you complete the assignment (e.g Youtube tutorials)?
What errors or bugs did you encounter while completing your assignment? How did you solve them?
What went really well and what could have gone better?

- I decided to use my previous assignment page and build upon it, I felt that it would be an interesting task that would also solidify my understanding on client vs server components. The first thing I had to figure out was how to transfer my delete solution from my previous assignment. I decided that the module had to be client side because of the setModal useState but I wanted to use the server to actually delete the comment. The way I did this was by passing the comment id up from my /reviews/:reviewId to the delete button and to the delete post modal. I made a DeleteAction function and stored it in the actions folder so I could call it within a client component.
- When I was creating the edit comment form, I started out with just updating it with placeholders in each input of the original data. The issue this caused was if you only editted one input, let's say the comment input, once you were redirected the comment would no longer have a username attached as the database now had an empty string as the value. I then tried using `value = ${data.username}` but this meant that you could no longer edit the comment as the value was already set. I tried defaultValue, this mostly worked but, if you clicked on an input and then didn't end up typing anything (a misclick or changed your mind), it would still send an empty string. I then found COALESCE, this meant that I can set it to either formvalues OR the original data if one is null (or an empty string). So if you clicked an input but did not edit it, sql would choose the original data.
- I had a lot of issues with the edit review so I ended up not quite fixing the bugs. I understand that the date would require more programming for it to be recieved in the correct format to display as a defaultvalue and that coalesce can't work appropriately as this form is more complex than the simple comment form. If I had more time I would fix this, because I did not I opted to include the current code (for the marker) but exclude a button that would enable a user to get to the edit page.

## Resources:

- To make my sorting/filtering drop down fully server side I used the Next docs: https://nextjs.org/docs/app/api-reference/components/form
- I used a few resources for understanding coalesce: https://neon.com/postgresql/postgresql-tutorial/postgresql-coalesce https://www.w3resource.com/PostgreSQL/snippets/postgresql-coalesce.php https://www.tigerdata.com/learn/understanding-postgresqls-coalesce-function
