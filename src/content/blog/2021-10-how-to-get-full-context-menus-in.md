---
image: "./2021-10-how-to-get-full-context-menus-in.png"
title: "How to Get Full Context Menus in Windows 11"
description: ""
pubDate: 2021-10-02T00:01:00.001Z
tags: ["News & Notice"]
slug: "/2021/10/how-to-get-full-context-menus-in"
---
**Truncated context menus are Windows 11's worst feature.**

**

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjiQU-sgn7kN4bo5Cko6rQQzTQwGHZJl9myV43ilqjqT0aMwagLrw-blne3yomWYSnopbaZ_6NUBcNezH_NuY030OARakRPnJzsDg-wvaTbPz9_4TrOTKe-qAg2QhTL0yGiQL7y148MkKA/s1600/1633132871796193-0.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjiQU-sgn7kN4bo5Cko6rQQzTQwGHZJl9myV43ilqjqT0aMwagLrw-blne3yomWYSnopbaZ_6NUBcNezH_NuY030OARakRPnJzsDg-wvaTbPz9_4TrOTKe-qAg2QhTL0yGiQL7y148MkKA/s1600/1633132871796193-0.png)

  
**

By far the most annoying new "feature" of Windows 11 is the truncated context menu you get when right-clicking on anything. Where prior versions of Windows showed all of your options, including different programs that could open a file, the new menus are limited to just a handful of choices, and not necessarily the ones you want. 

  

For example, when I installed Notepad++, a popular text editor, and then right-clicked on a .txt file, I was not shown the program as an option for opening it. Even under the "Open with" submenu, only the Windows notepad appeared. Sure, you can see the full list of options if you click "Show more options," but that's an extra click you didn't have to make in Windows 10.

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi1t0kapWHghAcMuYagxyo5WhTjQcz4g3Tp79jqFMwDsH8PWupQtrzuZ1m0X3wj4zKb6inUTQT7Mwmb8w_z03X7sEkEigYjLY2PkuunsIST_wUu0WGqJzcPxt0rnFaDNPFi-OTnvAj6PAo/s1600/1633132867612321-1.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi1t0kapWHghAcMuYagxyo5WhTjQcz4g3Tp79jqFMwDsH8PWupQtrzuZ1m0X3wj4zKb6inUTQT7Mwmb8w_z03X7sEkEigYjLY2PkuunsIST_wUu0WGqJzcPxt0rnFaDNPFi-OTnvAj6PAo/s1600/1633132867612321-1.png)

Perhaps Microsoft thinks this is a cleaner look and that users are just 'overwhelmed' with choices if they actually see the full context menu right away. But by dumbing down the context menu, Windows 11 wastes your time and insults your intelligence. Microsoft doesn't include an option in Settings to undo this travesty, but there is a registry hack that, at present, will give you full context menus in Windows 11.

  

  

  

**How to Get Full Context Menus in Windows 11**

  

1\. Open regedit. The easiest way is to hit Windows + R, enter regedit and hit Enter.

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgwJ9Ru2abpWJcHNp9jQb7e97dzSa16p1i_LPvyxPQdFRaDapo7N8yj3wzwikvF_AcZ_-nLEFW8p7az8bjojWM8rLfuTkT-PMuyzWzibYcksRDtE9Hlcr7WVaQylteUBJ23rd8sbw7I0rM/s1600/1633132863078708-2.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgwJ9Ru2abpWJcHNp9jQb7e97dzSa16p1i_LPvyxPQdFRaDapo7N8yj3wzwikvF_AcZ_-nLEFW8p7az8bjojWM8rLfuTkT-PMuyzWzibYcksRDtE9Hlcr7WVaQylteUBJ23rd8sbw7I0rM/s1600/1633132863078708-2.png)

  

  

2\. Click Yes if you are prompted by User Account Control.

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjQ6MaEDVebebjW-5xQVsrsorBkqM4awaERr8OHtxE_Uy5Nsc-hHsADcKOJCDB_lKgsvQToCQ_2TeGZ0jgySzEXE0ufs2NZFK5ZH0pRshy5QPR8esseI1iBvClzcPCbXAkKdEyobqrToPQ/s1600/1633132858674321-3.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjQ6MaEDVebebjW-5xQVsrsorBkqM4awaERr8OHtxE_Uy5Nsc-hHsADcKOJCDB_lKgsvQToCQ_2TeGZ0jgySzEXE0ufs2NZFK5ZH0pRshy5QPR8esseI1iBvClzcPCbXAkKdEyobqrToPQ/s1600/1633132858674321-3.png)

  

3\. Navigate to HKEY\_CURRENT\_USER\\SOFTWARE\\CLASSES\\CLSID\\

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi7bO0E2GCkm2f0M2HRaMzBs73Afc-obrpxRsU9EGdI7WhsrwsndwQ5lISFjMXDusjzwcwNsO-mIeezVyEG8qXJGJsvf22McEsFQmjNxZcqFQapvqvSefOpGq0lDDVC49kZTIHpLWGDhAU/s1600/1633132854128002-4.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi7bO0E2GCkm2f0M2HRaMzBs73Afc-obrpxRsU9EGdI7WhsrwsndwQ5lISFjMXDusjzwcwNsO-mIeezVyEG8qXJGJsvf22McEsFQmjNxZcqFQapvqvSefOpGq0lDDVC49kZTIHpLWGDhAU/s1600/1633132854128002-4.png)

  

4\. Create a new registry key called {86ca1aa0-34aa-4e8b-a509-50c905bae2a2} underneath CLSID. You can create keys by right-clicking in the right window pane and selecting New->Key then entering the correct name for the folder.  

  

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMxeWL18tY9_a68x0cFYt8ttuOjA6hYusrC7oKmRXh-xMHZ995fIMkXiqeKbX1W-r1iZ-UE3f-xltAe3AUh00G6pQpR81V3M_KtyhrDSVqgP6gAMh4YxervJXESYS4dHmiX9PtfIpNYCw/s1600/1633132849704998-5.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjMxeWL18tY9_a68x0cFYt8ttuOjA6hYusrC7oKmRXh-xMHZ995fIMkXiqeKbX1W-r1iZ-UE3f-xltAe3AUh00G6pQpR81V3M_KtyhrDSVqgP6gAMh4YxervJXESYS4dHmiX9PtfIpNYCw/s1600/1633132849704998-5.png)

  

5\. Create a new key called InprocServer32 underneath {86ca1aa0-34aa-4e8b-a509-50c905bae2a2}.

  

6\. Open the (Default) key in InprocServer32 and set its value to blank, then click OK.

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVfY9kRmxz3DQVJCPLzNccfeKkx6snz9ukweDlmhIqiXKgXO3EhjnQsuev8sye_VosKmv5j8QNxNy0GcD-7WOnn0ZBsWuLXoQSGBb5MW4dphOj_Pck_iiJssdypXyVOvWmvEkT-l_sBog/s1600/1633132845215248-6.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVfY9kRmxz3DQVJCPLzNccfeKkx6snz9ukweDlmhIqiXKgXO3EhjnQsuev8sye_VosKmv5j8QNxNy0GcD-7WOnn0ZBsWuLXoQSGBb5MW4dphOj_Pck_iiJssdypXyVOvWmvEkT-l_sBog/s1600/1633132845215248-6.png)

You will notice that the Data which was originally "(value not set)" is now shown as blank.

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg87bnxXQJUxl_cUv9OW-VFLNklvsVyO2PA5sVGrsjEo0Bf4xMa3N0dX0FXWCB560TTnIzTZsOMZh8iza9Zan-WLjD5It1WWi6Po4v0thkjnW7IrBdeAcnJ9A4U4DtPar87fLDVT9ZwioE/s1600/1633132839963397-7.png)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg87bnxXQJUxl_cUv9OW-VFLNklvsVyO2PA5sVGrsjEo0Bf4xMa3N0dX0FXWCB560TTnIzTZsOMZh8iza9Zan-WLjD5It1WWi6Po4v0thkjnW7IrBdeAcnJ9A4U4DtPar87fLDVT9ZwioE/s1600/1633132839963397-7.png)

**7\. Close registry editor and reboot.**

You will now see the classic-style context menu. If you want to revert back to the default, limited context menu, delete the InProc32 key.