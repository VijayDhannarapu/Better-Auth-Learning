export { cn } from "cn"

export const VALID_DOMAINS = () =>{
    const domains = ["gmail.com", "yahoo.com", "outlook.com", "student.gitam.edu"];

    if(process.env.NODE_ENV === "development")
        domains.push("example.com")

    return domains;
}

export const normalizeName = (name: string) => {
    return name
            .trim()
            .toLowerCase()
            .replace(/\s+/g, " ") // make multiple whitespaces  to single whitespace Eg: vijay   D => vijay D
            .replace(/[^a-zA-Z\s'-]/g, "") // except alphabets remove everthing Eg: vijay123. D => vijay D
            .replace(/\s+/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase()) //change every first letter of word to upper
}