export function handlePageSelect(e, page, setCurrentPage) {
    if (e && typeof e.preventDefault === "function") {
        e.preventDefault();
    }
    if (typeof setCurrentPage === "function") {
        setCurrentPage(page);
    }
}
