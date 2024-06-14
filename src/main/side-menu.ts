import { type Menu } from "@/stores/menuSlice";

interface user{
  user : {
    role : string;
  }
}
const user : any = localStorage.getItem('userData');
let userData: user = {
  user: {
    role: ""
  }
};
if(user && user !== undefined){
  userData = JSON.parse(user)
}
console.log("USER ROLE" , userData?.user?.role)

const menu: Array<Menu | "divider"> =(userData?.user?.role === "admin")? [
  {
    icon: "Home",
    title: "Dashboard",
    pathname: "/"
  },
  // {
  //   icon: "User",
  //   title: "Reporters",
  //   pathname: "/reporters"
  // },
  {
    icon: "FilePenLine",
    title: "Journals Classification",
    pathname: "/journalclassification"
  },
  // {
  //   icon: "ShoppingBag",
  //   title: "Categories",
  //   pathname: "/categories"
  // },
  // {
  //   icon: "ShoppingBag",
  //   title: "Sub Categories",
  //   pathname: "/sub-categories"
  // },
  // {
  //   icon: "HardDrive",
  //   title: "News Content",
  //   pathname: "/news-content"
  // },
]:[
  {
    icon: "Home",
    title: "Dashboard",
    pathname: "/"
  },
  {
    icon: "HardDrive",
    title: "News Content",
    pathname: "/news-content"
  },
];

export default menu;
