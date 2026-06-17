// --- Menu Mobile Toggle ---
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Altera o ícone de hambúrguer para fechar (X)
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Fecha o menu ao clicar em qualquer link (Melhor UX mobile)
document.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});

// --- Alternância de Formulário Dinâmico (Cliente vs Fornecedor) ---
function switchForm(type) {
    const tabs = document.querySelectorAll('.tab-btn');
    const msgLabel = document.getElementById('msg-label');
    const messageInput = document.getElementById('message');
    const formType = document.getElementById('form-type');

    // Atualiza estado visual dos botões
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');

    formType.value = type;

    // Altera os placeholders e labels dependendo do público-alvo
    if (type === 'cliente') {
        msgLabel.innerText = 'Sua Necessidade (Volume, medidas, aplicação, etc.)';
        messageInput.placeholder = 'Ex: Preciso de 50 bobinas de filme stretch de 50cm...';
    } else {
        msgLabel.innerText = 'Descrição dos Equipamentos / Matéria-Prima';
        messageInput.placeholder = 'Ex: Fornecemos resina PEBD reciclada com capacidade de 20 toneladas/mês...';
    }
}

// --- Envio de Formulário com Feedback visual ---
function handleFormSubmit(event) {
    event.preventDefault();
    
    const feedback = document.getElementById('form-feedback');
    const formType = document.getElementById('form-type').value;
    
    // Simulação de envio com sucesso (Ideal para o GitHub Pages)
    feedback.classList.remove('hidden', 'success');
    feedback.classList.add('success');
    
    if (formType === 'cliente') {
        feedback.innerText = 'Obrigado! Nossa equipe comercial entrará em contato em breve com seu orçamento.';
    } else {
        feedback.innerText = 'Proposta recebida com sucesso! Nosso setor de suprimentos analisará os dados.';
    }

    // Limpa o formulário após envio
    document.getElementById('main-form').reset();

    // Remove a mensagem após 5 segundos
    setTimeout(() => {
        feedback.classList.add('hidden');
    }, 5000);
}

// --- Efeito Ativo nos Links de Navegação ao Scrollar ---
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});