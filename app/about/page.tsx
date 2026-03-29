"use client"

import { Metadata } from "next"

export const metadata: Metadata = {
  title: "ABout us | Name of Website",
  description: "A lot of keywords",
  keywords: "about, company, mission, ai, saas",
  twitter: {
    card: "summary_large_image",
    title: "About us | Twitter"
  }
}

export default function aboutPage() {
  console.log("Hey")
  return (
    <div>
      <h1>About page</h1>
      <button onClick={() => alert("Wassup")}>Click me</button> 
    </div>
  )
}
