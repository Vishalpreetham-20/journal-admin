const user = localStorage.getItem('userData');
let userData = {
    user: {
        role: ""
    }
};
if (user && user !== undefined) {
    userData = JSON.parse(user);
}
console.log("USER ROLE", userData?.user?.role);
const menu = (userData?.user?.role === "admin") ? [
    {
        icon: "Home",
        title: "Welcome",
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
    {
        icon: "ShoppingBag",
        title: "Editorial Board",
        pathname: "/EditorialBoard"
    },
    {
        icon: "ShoppingBag",
        title: "Journals",
        pathname: "/journals"
    },
    {
        icon: "HardDrive",
        title: "Page Menu",
        pathname: "/page-menu"
    },
    {
        icon: "HardDrive",
        title: "All Pages",
        pathname: "/all-page"
    },
    {
        icon: "HardDrive",
        title: "Home Pages",
        pathname: "/home-page"
    },
    {
        icon: "HardDrive",
        title: "Site Setting",
        pathname: "/site-setting"
    },
    {
        icon: "HardDrive",
        title: "Article Management",
        subMenu: [
            {
                icon: "Activity",
                pathname: "/article-list",
                title: "Articles",
            },
            {
                icon: "ActivitySquare",
                pathname: "/article-in-press-and-archive",
                title: "Articles in Press & Archive"
            },
            {
                icon: "HardDrive",
                title: "Articles Voume & Issue",
                pathname: "/articles-volume-and-issue"
            },
            {
                icon: "HardDrive",
                title: "Year Wise Published Articles",
                pathname: "/year-wise-published-articles"
            },
            {
                icon: "HardDrive",
                title: "Journal Highlight",
                pathname: "/journal-highlight"
            },
            {
                icon: "HardDrive",
                title: "Special Issue & Advertisement Banners",
                pathname: "/special-issue-and-advertisement-banners"
            },
            {
                icon: "HardDrive",
                title: "Article Types",
                pathname: "/article-types-list"
            },
        ],
    },
    {
        icon: "UsersRound",
        title: "User List",
        pathname: "/user-list"
    },
    {
        icon: "Newspaper",
        title: "Online Submit Article",
        pathname: "/online-submit-article"
    }
] : [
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
