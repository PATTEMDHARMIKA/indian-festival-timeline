export function showModal(content) {
    const modal = document.getElementById("modal");
    if (!modal)
        return;
    modal.innerHTML = `<div class="modal-content">${content}</div>`;
    modal.style.display = "block";
}
export function closeModal() {
    const modal = document.getElementById("modal");
    if (!modal)
        return;
    modal.style.display = "none";
}
