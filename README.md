# Netlify Link

https://urlshortener0304.netlify.app/

The page takes a long URL and makes a short version. I've tried 2 times so only have 3 tries left.
You can copy the short URL into clipboard. Input displays an error on blur of there's no text inside, on submit there's going to be an error message if the input's value is not a valid URL.

# Reflection
I have completely missed the part where the Rubrik says we needed to use Typescript so I used Javascript. The whole task seemed quite manageable, I struggled the most with CSS - wasted hours on it and you can see I barely added elements, leaving functionality. Need to do more CSS and bootstrap react studying because it's still hard to figure out what goes where and even what options I have for styling.
I did separate components for the list of links and the input form. My App manages the state. I think I might have taken the function out of the App, but I was unsure if I'd be able to then manage state correctly so I didn't. When researching I read that i might end up making a function tha returns a promise - and I'm still not 100% clear on promises. Might have used context here - but didn't have enough time (wasted on CSS) to try/research.
Haven't made any custom hooks and not sure if that was needed at all since there's not any repeated actions, I believe?
I've also deployed and have not tried the actual API inside the deployed version(I've tried my fake0shortner only), don't want to lose those tries - but it worked before!