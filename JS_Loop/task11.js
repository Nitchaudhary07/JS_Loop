// Use continue to skip the current iteration and move to the next one.

var guest = 0;
while(guest <= 10)
{
    console.log("Guest", guest);
    if(guest == 3)
    {
        continue;
    }
    guest++;
}
