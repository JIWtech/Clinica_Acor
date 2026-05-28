/**
 * Clínica Acor - Agendamento Modal Script
 * Dynamically injects the scheduling modal and handles all interaction logic.
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Create and Inject Modal HTML
    const modal = document.createElement("div");
    modal.id = "scheduleModal";
    modal.className = "schedule-modal";
    
    modal.innerHTML = `
        <div class="schedule-modal-content">
            <button class="close-modal-btn" id="closeScheduleModal" aria-label="Fechar">&times;</button>
            <h2>Como deseja agendar?</h2>
            <p class="modal-subtitle">Escolha um dos canais oficiais da Clínica Acor para marcar sua consulta ou exame.</p>
            
            <div class="schedule-options-grid">
                <!-- Option 1: Phone -->
                <div class="schedule-option-card">
                    <div class="option-icon"><i class="fa-solid fa-phone"></i></div>
                    <h3>Telefone</h3>
                    <p class="option-desc">Ligue diretamente para nossa central de atendimento e fale com nossa equipe.</p>
                    <div class="option-hours">
                        <strong>(11) 5094-0300</strong><br>
                        <strong>(11) 3214-4109</strong><br>
                        <small>Seg a Sex: 7h30 às 17h30 | Sáb: 8h às 12h</small>
                    </div>
                    <a href="tel:+551150940300" class="option-btn">Ligar Agora</a>
                </div>
                
                <!-- Option 2: WhatsApp (Highlighted) -->
                <div class="schedule-option-card highlighted">
                    <div class="option-icon"><i class="fa-brands fa-whatsapp"></i></div>
                    <h3>WhatsApp</h3>
                    <p class="option-desc">Envie uma mensagem instantânea para nossa recepção pelo WhatsApp.</p>
                    <div class="option-hours">
                        <strong>(11) 3237-1201</strong><br>
                        <small>Seg a Sex: 8h00 às 17h00</small>
                    </div>
                    <a href="https://api.whatsapp.com/send?phone=551132371201&text=Ol%C3%A1,%20Vi%20no%20site!%20Gostaria%20de%20agendar%20uma%20consulta." target="_blank" class="option-btn btn-whatsapp">Iniciar Conversa</a>
                </div>
                
                <!-- Option 3: Web Portal -->
                <div class="schedule-option-card">
                    <div class="option-icon"><i class="fa-solid fa-globe"></i></div>
                    <h3>Agendamento Web</h3>
                    <p class="option-desc">Acesse nosso portal online para marcar seu horário com total praticidade.</p>
                    <div class="option-hours">
                        <strong>Disponível 24h</strong><br>
                        <small>Todos os dias da semana</small>
                    </div>
                    <a href="https://clinicaacor.com.br/agendamento" target="_blank" class="option-btn">Agendar Online</a>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 2. Interaction Logic
    const closeBtn = document.getElementById("closeScheduleModal");
    
    const openModal = (e) => {
        if (e) e.preventDefault();
        modal.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent body scroll
    };
    
    const closeModal = () => {
        modal.classList.remove("active");
        document.body.style.overflow = ""; // Restore body scroll
    };
    
    // Attach event listeners to all triggers dynamically (handles dynamically added buttons too)
    document.addEventListener("click", (e) => {
        const trigger = e.target.closest(".trigger-schedule");
        if (trigger) {
            openModal(e);
        }
    });
    
    // Close on close button click
    closeBtn.addEventListener("click", closeModal);
    
    // Close on clicking outside the modal content
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close on Escape key press
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });
});
