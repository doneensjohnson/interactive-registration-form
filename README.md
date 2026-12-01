# interactive-registration-form

Reflection

I attempted to run the validation checks before submitting the form. I wanted the checks to catch any user errors when registering information. However, the preventDefault showed some success in using the code, but it did not fully operate as I wanted when it did not provide the success alert.

I did not have to write additional js code, so I was able to just enter certain requirements directly into the html lines. I still struggled with the event listeners and getting the error/success alerts to show on screen for an extended time. Certain alerts only flashed on the screen. I suppose I would want to use both to make the web page one that supports a reliable user experience.

The alerts were set to store the username in localstorage that should check for the username when the user attempts to log in. From my understanding, I must be mindful of how much I am storing if it is providing confidential information - for instance, I should not store the password to localstorage.

One of my challenges is in making sure I have included the inputs and errors within the js. At one point, I was including one without the other. I also had to realize that I could not just leave the values empty if I wanted the form to check for specifics, and finding the requirements for the password.

I made the error messages user-friendly by having the alerts written in full short sentences. However, the displaying did not remain on the screen for an extended time for the user. Therefore, I went back to the html and added the specifics so it was on the screen, just as the password requirements stayed on the screen.