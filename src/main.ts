interface FichaSkill {
  id: string;
  name: string;
  bonus: number;
  level: 'NÃO TREINADO' | 'TREINADO' | 'VETERANO' | 'EXPERT';
  icon: string;
}

interface FichaItem {
  id: string;
  name: string;
  category: string;
  space: number;
}

function iniciarFicha() {
  console.log("Ficha Ativa - Atributos Editáveis Carregados!");

  // --- 1. PERSISTÊNCIA GERAL ---
  function salvarDadosGlobais() {
    const avatarImg = document.getElementById('char-avatar-img') as HTMLImageElement | null;
    if (avatarImg) localStorage.setItem('ordem_char_avatar', avatarImg.src);
    
    localStorage.setItem('ordem_char_name', document.getElementById('char-name-val')?.textContent || '');
    localStorage.setItem('ordem_char_class', document.getElementById('char-class-head')?.textContent || '');
    localStorage.setItem('ordem_char_origin', document.getElementById('char-origin-head')?.textContent || '');
    localStorage.setItem('ordem_char_trail', document.getElementById('char-trail-head')?.textContent || '');

    localStorage.setItem('ordem_weapon_name', document.getElementById('weapon-name-val')?.textContent || '');
    const weaponImg = document.getElementById('weapon-img-val') as HTMLImageElement | null;
    if (weaponImg) localStorage.setItem('ordem_weapon_url', weaponImg.src);
    
    localStorage.setItem('ordem_weapon_dano', document.getElementById('weapon-stat-dano')?.textContent || '');
    localStorage.setItem('ordem_weapon_crit', document.getElementById('weapon-stat-crit')?.textContent || '');
    localStorage.setItem('ordem_weapon_range', document.getElementById('weapon-stat-range')?.textContent || '');

    // Salvar Atributos
    localStorage.setItem('ordem_attr_agi', document.getElementById('attr-agi-val')?.textContent || '6');
    localStorage.setItem('ordem_attr_int', document.getElementById('attr-int-val')?.textContent || '1');
    localStorage.setItem('ordem_attr_vig', document.getElementById('attr-vig-val')?.textContent || '1');
    localStorage.setItem('ordem_attr_pre', document.getElementById('attr-pre-val')?.textContent || '4');
    localStorage.setItem('ordem_attr_for', document.getElementById('attr-for-val')?.textContent || '1');
  }

  function carregarDadosGlobais() {
    const avatarImg = document.getElementById('char-avatar-img') as HTMLImageElement | null;
    if (avatarImg) avatarImg.src = localStorage.getItem('ordem_char_avatar') || '/src/avatar.png';
    
    const savedName = localStorage.getItem('ordem_char_name') || 'Asuna';
    if(document.getElementById('char-name-val')) document.getElementById('char-name-val')!.textContent = savedName;
    if(document.getElementById('char-name-head')) document.getElementById('char-name-head')!.textContent = savedName;
    if(document.getElementById('char-class-head')) document.getElementById('char-class-head')!.textContent = localStorage.getItem('ordem_char_class') || 'Combatente';
    if(document.getElementById('char-origin-head')) document.getElementById('char-origin-head')!.textContent = localStorage.getItem('ordem_char_origin') || 'Inventor Paranormal';
    if(document.getElementById('char-trail-head')) document.getElementById('char-trail-head')!.textContent = localStorage.getItem('ordem_char_trail') || 'Guerreiro';

    if (document.getElementById('weapon-name-val')) document.getElementById('weapon-name-val')!.textContent = localStorage.getItem('ordem_weapon_name') || 'Florete Vibrante';
    const weaponImg = document.getElementById('weapon-img-val') as HTMLImageElement | null;
    if (weaponImg) weaponImg.src = localStorage.getItem('ordem_weapon_url') || '/src/florete.png';
    
    if (document.getElementById('weapon-stat-dano')) document.getElementById('weapon-stat-dano')!.textContent = localStorage.getItem('ordem_weapon_dano') || 'd8 + 12';
    if (document.getElementById('weapon-stat-crit')) document.getElementById('weapon-stat-crit')!.textContent = localStorage.getItem('ordem_weapon_crit') || '14 / x';
    if (document.getElementById('weapon-stat-range')) document.getElementById('weapon-stat-range')!.textContent = localStorage.getItem('ordem_weapon_range') || 'Corpo a Corpo';

    // Carregar Atributos
    if(document.getElementById('attr-agi-val')) document.getElementById('attr-agi-val')!.textContent = localStorage.getItem('ordem_attr_agi') || '6';
    if(document.getElementById('attr-int-val')) document.getElementById('attr-int-val')!.textContent = localStorage.getItem('ordem_attr_int') || '1';
    if(document.getElementById('attr-vig-val')) document.getElementById('attr-vig-val')!.textContent = localStorage.getItem('ordem_attr_vig') || '1';
    if(document.getElementById('attr-pre-val')) document.getElementById('attr-pre-val')!.textContent = localStorage.getItem('ordem_attr_pre') || '4';
    if(document.getElementById('attr-for-val')) document.getElementById('attr-for-val')!.textContent = localStorage.getItem('ordem_attr_for') || '1';
  }

  carregarDadosGlobais();

  const charNameVal = document.getElementById('char-name-val');
  const charNameHead = document.getElementById('char-name-head');
  if (charNameVal && charNameHead) {
    charNameVal.addEventListener('input', () => { charNameHead.textContent = charNameVal.textContent; salvarDadosGlobais(); });
    charNameHead.addEventListener('input', () => { charNameVal.textContent = charNameHead.textContent; salvarDadosGlobais(); });
    const preventEnter = (e: Event) => { const kbEvent = e as KeyboardEvent; if(kbEvent.key === 'Enter') kbEvent.preventDefault(); };
    charNameVal.addEventListener('keydown', preventEnter);
    charNameHead.addEventListener('keydown', preventEnter);
  }
  
  document.querySelectorAll('.top-header-new .h-val').forEach((field) => {
    if(field.id !== 'char-name-head') {
      field.addEventListener('blur', salvarDadosGlobais);
      field.addEventListener('keydown', (e: Event) => { const kbEvent = e as KeyboardEvent; if(kbEvent.key === 'Enter') { kbEvent.preventDefault(); (kbEvent.target as HTMLElement).blur(); } });
    }
  });

  // --- 2. NAVEGAÇÃO ENTRE TELAS ---
  document.querySelectorAll('.sidebar-nav .nav-item').forEach((item) => {
    (item as HTMLElement).onclick = (e: MouseEvent) => {
      e.preventDefault(); 
      const text = item.textContent?.trim().toUpperCase() || '';
      document.querySelectorAll('.sidebar-nav .nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
      
      if (text === 'ANOTAÇÕES') document.getElementById('view-anotacoes')?.classList.add('active');
      else if (text === 'INVENTÁRIO') document.getElementById('view-inventario')?.classList.add('active');
      else document.getElementById('view-dashboard')?.classList.add('active');
    };
  });

  // --- 3. MODAIS GERAIS E EDIÇÃO ---
  function fecharTodosModais() {
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      const el = overlay as HTMLElement;
      el.classList.remove('active');
      setTimeout(() => el.style.display = 'none', 300);
    });
  }
  function abrirModal(id: string) {
    const m = document.getElementById(id);
    if(m) { m.style.display = 'flex'; setTimeout(() => m.classList.add('active'), 10); }
  }

  document.querySelectorAll('.modal-cancel-btn').forEach((btn) => { (btn as HTMLElement).onclick = fecharTodosModais; });
  document.querySelectorAll('.modal-overlay').forEach((overlay) => { (overlay as HTMLElement).onclick = (e: MouseEvent) => { if (e.target === overlay) fecharTodosModais(); }; });

  // Avatar
  const btnEditAvatar = document.getElementById('btn-edit-avatar');
  if (btnEditAvatar) btnEditAvatar.onclick = () => { const inputUrl = document.getElementById('in-avatar-url') as HTMLInputElement | null; const avatarImg = document.getElementById('char-avatar-img') as HTMLImageElement | null; if (inputUrl && avatarImg) inputUrl.value = avatarImg.src; abrirModal('modal-avatar-editor'); };
  const btnSaveAvatar = document.getElementById('btn-save-avatar');
  if (btnSaveAvatar) btnSaveAvatar.onclick = () => { const inputUrl = document.getElementById('in-avatar-url') as HTMLInputElement | null; const avatarImg = document.getElementById('char-avatar-img') as HTMLImageElement | null; if (inputUrl && avatarImg) { const url = inputUrl.value.trim(); if(url) { avatarImg.src = url; salvarDadosGlobais(); } } fecharTodosModais(); };

  // Arma Principal
  const btnEditWeapon = document.getElementById('btn-edit-weapon');
  if (btnEditWeapon) btnEditWeapon.onclick = () => {
    (document.getElementById('in-weapon-name') as HTMLInputElement).value = document.getElementById('weapon-name-val')?.textContent || '';
    (document.getElementById('in-weapon-url') as HTMLInputElement).value = (document.getElementById('weapon-img-val') as HTMLImageElement)?.src || '';
    (document.getElementById('in-weapon-dano') as HTMLInputElement).value = document.getElementById('weapon-stat-dano')?.textContent || '';
    (document.getElementById('in-weapon-crit') as HTMLInputElement).value = document.getElementById('weapon-stat-crit')?.textContent || '';
    (document.getElementById('in-weapon-range') as HTMLInputElement).value = document.getElementById('weapon-stat-range')?.textContent || '';
    abrirModal('modal-weapon-editor');
  };

  const btnSaveWeapon = document.getElementById('btn-save-weapon');
  if (btnSaveWeapon) btnSaveWeapon.onclick = () => {
    const domWName = document.getElementById('weapon-name-val'); const domWImg = document.getElementById('weapon-img-val') as HTMLImageElement | null;
    if(domWName) domWName.textContent = (document.getElementById('in-weapon-name') as HTMLInputElement).value.trim();
    if(domWImg) domWImg.src = (document.getElementById('in-weapon-url') as HTMLInputElement).value.trim();
    const domDano = document.getElementById('weapon-stat-dano'); if(domDano) domDano.textContent = (document.getElementById('in-weapon-dano') as HTMLInputElement).value.trim();
    const domCrit = document.getElementById('weapon-stat-crit'); if(domCrit) domCrit.textContent = (document.getElementById('in-weapon-crit') as HTMLInputElement).value.trim();
    const domRange = document.getElementById('weapon-stat-range'); if(domRange) domRange.textContent = (document.getElementById('in-weapon-range') as HTMLInputElement).value.trim();
    salvarDadosGlobais(); fecharTodosModais();
  };

  // --- LÓGICA NOVA: EDITAR ATRIBUTOS ---
  const btnEditAttributes = document.getElementById('btn-edit-attributes');
  const btnSaveAttributes = document.getElementById('btn-save-attributes');

  if (btnEditAttributes) {
    btnEditAttributes.onclick = () => {
      (document.getElementById('in-attr-agi') as HTMLInputElement).value = document.getElementById('attr-agi-val')?.textContent || '1';
      (document.getElementById('in-attr-int') as HTMLInputElement).value = document.getElementById('attr-int-val')?.textContent || '1';
      (document.getElementById('in-attr-vig') as HTMLInputElement).value = document.getElementById('attr-vig-val')?.textContent || '1';
      (document.getElementById('in-attr-pre') as HTMLInputElement).value = document.getElementById('attr-pre-val')?.textContent || '1';
      (document.getElementById('in-attr-for') as HTMLInputElement).value = document.getElementById('attr-for-val')?.textContent || '1';
      abrirModal('modal-attributes-editor');
    };
  }

  if (btnSaveAttributes) {
    btnSaveAttributes.onclick = () => {
      document.getElementById('attr-agi-val')!.textContent = (document.getElementById('in-attr-agi') as HTMLInputElement).value || '1';
      document.getElementById('attr-int-val')!.textContent = (document.getElementById('in-attr-int') as HTMLInputElement).value || '1';
      document.getElementById('attr-vig-val')!.textContent = (document.getElementById('in-attr-vig') as HTMLInputElement).value || '1';
      document.getElementById('attr-pre-val')!.textContent = (document.getElementById('in-attr-pre') as HTMLInputElement).value || '1';
      document.getElementById('attr-for-val')!.textContent = (document.getElementById('in-attr-for') as HTMLInputElement).value || '1';
      
      salvarDadosGlobais();
      fecharTodosModais();
    };
  }


  // --- 4. GESTÃO DE INVENTÁRIO ---
  let inventoryData: FichaItem[] = [];
  const inventoryListDOM = document.getElementById('dynamic-inventory-list');
  const maxSpaceDOM = document.getElementById('inv-space-max');
  
  function carregarInventario() {
    const saved = localStorage.getItem('ordem_inventory_data');
    if (saved) {
      inventoryData = JSON.parse(saved);
    } else {
      inventoryData = [
        { id: 'inv_1', name: 'Florete Vibrante', category: 'IV', space: 2 },
        { id: 'inv_2', name: 'Vestimenta de Ocultismo', category: 'III', space: 1 },
        { id: 'inv_3', name: 'Mochila Militar', category: 'I', space: 0 }
      ];
      localStorage.setItem('ordem_inventory_data', JSON.stringify(inventoryData));
    }
    const savedMax = localStorage.getItem('ordem_inventory_max_space');
    if(savedMax && maxSpaceDOM) maxSpaceDOM.textContent = savedMax;
    renderizarInventario();
  }

  function renderizarInventario() {
    if(!inventoryListDOM) return;
    inventoryListDOM.innerHTML = '';
    let totalSpaceUsed = 0;

    inventoryData.forEach(item => {
      totalSpaceUsed += Number(item.space);
      const row = document.createElement('div');
      row.className = 'inv-row';
      row.innerHTML = `
        <div class="ir-name"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg> ${item.name}</div>
        <div class="ir-cat">CAT ${item.category}</div>
        <div class="ir-space">${item.space}</div>
        <div class="ir-action">
          <button class="eh-btn btn-delete btn-del-item" data-id="${item.id}" title="Excluir Item">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#e61c1c" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
          </button>
        </div>
      `;
      inventoryListDOM.appendChild(row);
    });

    document.querySelectorAll('.btn-del-item').forEach(btn => {
      (btn as HTMLElement).onclick = (e) => {
        const targetId = ((e.currentTarget as HTMLElement).getAttribute('data-id'));
        if(targetId) {
          inventoryData = inventoryData.filter(i => i.id !== targetId);
          localStorage.setItem('ordem_inventory_data', JSON.stringify(inventoryData));
          renderizarInventario();
        }
      };
    });

    atualizarBarraInventario(totalSpaceUsed);
  }

  function atualizarBarraInventario(used: number) {
    const usedDOM = document.getElementById('inv-space-used');
    const barFill = document.getElementById('inv-space-bar');
    const maxVal = parseInt(maxSpaceDOM?.textContent || '10', 10) || 10;
    
    if(usedDOM) usedDOM.textContent = used.toString();
    if(barFill) {
      let perc = (used / maxVal) * 100;
      if (perc > 100) perc = 100;
      barFill.style.width = `${perc}%`;
      
      if (used > maxVal) { barFill.style.backgroundColor = '#8a1414'; usedDOM!.style.color = '#8a1414'; } 
      else if (used === maxVal) { barFill.style.backgroundColor = '#e61c1c'; usedDOM!.style.color = '#e61c1c'; } 
      else { barFill.style.backgroundColor = '#c2a678'; usedDOM!.style.color = '#fff'; }
    }
  }

  if (maxSpaceDOM) {
    maxSpaceDOM.addEventListener('blur', () => { localStorage.setItem('ordem_inventory_max_space', maxSpaceDOM.textContent || '10'); renderizarInventario(); });
    maxSpaceDOM.addEventListener('keydown', (e: Event) => { const kbEvent = e as KeyboardEvent; if(kbEvent.key === 'Enter') { kbEvent.preventDefault(); (kbEvent.target as HTMLElement).blur(); } });
  }

  const btnAddItem = document.getElementById('btn-add-item');
  const btnSaveItem = document.getElementById('btn-save-item');

  if (btnAddItem) btnAddItem.onclick = () => { (document.getElementById('in-item-name') as HTMLInputElement).value = ''; (document.getElementById('in-item-cat') as HTMLSelectElement).value = '0'; (document.getElementById('in-item-space') as HTMLInputElement).value = '1'; abrirModal('modal-item-editor'); };
  
  if (btnSaveItem) btnSaveItem.onclick = () => {
    const name = (document.getElementById('in-item-name') as HTMLInputElement).value.trim() || 'Novo Item';
    const cat = (document.getElementById('in-item-cat') as HTMLSelectElement).value;
    const space = parseInt((document.getElementById('in-item-space') as HTMLInputElement).value, 10) || 0;
    inventoryData.push({ id: 'inv_' + Date.now().toString(), name: name, category: cat, space: space });
    localStorage.setItem('ordem_inventory_data', JSON.stringify(inventoryData));
    renderizarInventario(); fecharTodosModais();
  };

  carregarInventario();

  // --- 5. GESTÃO DE PERÍCIAS ---
  const genericIcon = '<polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon>';
  const defaultSkills: FichaSkill[] = [
    { id: '1', name: 'Acrobacia', bonus: 0, level: 'NÃO TREINADO', icon: '<circle cx="12" cy="12" r="10"></circle><path d="M12 8v4"></path><path d="M12 16h.01"></path>' },
    { id: '2', name: 'Adestramento', bonus: 0, level: 'NÃO TREINADO', icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>' },
    { id: '3', name: 'Artes', bonus: 0, level: 'NÃO TREINADO', icon: genericIcon },
    { id: '4', name: 'Atletismo', bonus: 0, level: 'NÃO TREINADO', icon: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>' },
    { id: '5', name: 'Atualidades', bonus: 0, level: 'NÃO TREINADO', icon: genericIcon },
    { id: '6', name: 'Ciências', bonus: 0, level: 'NÃO TREINADO', icon: '<path d="M10 2v7.31"></path><path d="M14 9.3V1.99"></path><path d="M8.5 2h7"></path><path d="M14 9.3a6.5 6.5 0 1 1-4 0"></path><path d="M5.52 16h12.96"></path>' },
    { id: '7', name: 'Crime', bonus: 0, level: 'NÃO TREINADO', icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0110 0v4"></path>' },
    { id: '8', name: 'Diplomacia', bonus: 0, level: 'NÃO TREINADO', icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>' },
    { id: '9', name: 'Enganação', bonus: 0, level: 'NÃO TREINADO', icon: '<path d="M12 2a10 10 0 1 0 10 10H12V2z"></path><path d="M12 2a10 10 0 0 1 10 10H12V2z"></path>' },
    { id: '10', name: 'Fortitude', bonus: 22, level: 'EXPERT', icon: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>' },
    { id: '11', name: 'Furtividade', bonus: 5, level: 'TREINADO', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>' },
    { id: '12', name: 'Iniciativa', bonus: 10, level: 'VETERANO', icon: '<circle cx="12" cy="12" r="10"></circle><path d="M12 8l4 4-4 4M8 12h8"></path>' },
    { id: '13', name: 'Intimidação', bonus: 0, level: 'NÃO TREINADO', icon: '<path d="M2 20h20"></path><path d="M5 20V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"></path><path d="M9 16h6"></path><path d="M9 12h6"></path><path d="M9 8h6"></path>' },
    { id: '14', name: 'Intuição', bonus: 0, level: 'NÃO TREINADO', icon: genericIcon },
    { id: '15', name: 'Investigação', bonus: 0, level: 'NÃO TREINADO', icon: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' },
    { id: '16', name: 'Luta', bonus: 15, level: 'EXPERT', icon: '<path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v4h2v-2.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v7l-4 4.5v3.5h-4v-4l-3-3v-5l2-2v4h2z"></path>' },
    { id: '17', name: 'Medicina', bonus: 0, level: 'NÃO TREINADO', icon: '<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"></path><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line>' },
    { id: '18', name: 'Ocultismo', bonus: 7, level: 'TREINADO', icon: '<path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>' },
    { id: '19', name: 'Percepção', bonus: 5, level: 'TREINADO', icon: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>' },
    { id: '20', name: 'Pilotagem', bonus: 0, level: 'NÃO TREINADO', icon: genericIcon },
    { id: '21', name: 'Pontaria', bonus: 0, level: 'NÃO TREINADO', icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle>' },
    { id: '22', name: 'Inventor', bonus: 7, level: 'TREINADO', icon: genericIcon },
    { id: '23', name: 'Reflexos', bonus: 15, level: 'EXPERT', icon: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>' },
    { id: '24', name: 'Religião', bonus: 2, level: 'NÃO TREINADO', icon: genericIcon },
    { id: '25', name: 'Sobrevivência', bonus: 0, level: 'NÃO TREINADO', icon: genericIcon },
    { id: '26', name: 'Tática', bonus: 0, level: 'NÃO TREINADO', icon: genericIcon },
    { id: '27', name: 'Tecnologia', bonus: 0, level: 'NÃO TREINADO', icon: genericIcon },
    { id: '28', name: 'Vontade', bonus: 19, level: 'EXPERT', icon: '<circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle><line x1="12" y1="2" x2="12" y2="4"></line><line x1="12" y1="20" x2="12" y2="22"></line><line x1="2" y1="12" x2="4" y2="12"></line><line x1="20" y1="12" x2="22" y2="12"></line>' }
  ];

  let currentSkills: FichaSkill[] = [];
  const skillsListDOM = document.getElementById('dynamic-skills-list');

  function carregarPericiasDOM() {
    const saved = localStorage.getItem('ordem_skills_list_v4');
    if (saved) currentSkills = JSON.parse(saved);
    else { currentSkills = [...defaultSkills]; localStorage.setItem('ordem_skills_list_v4', JSON.stringify(currentSkills)); }
    renderizarPericias();
  }

  function renderizarPericias() {
    if(!skillsListDOM) return;
    skillsListDOM.innerHTML = '';

    currentSkills.forEach(skill => {
      let rowClass = 'not-trained-row';
      let strokeColor = '#9e8e8e';
      
      if (skill.level === 'EXPERT') { rowClass = 'expert-row'; strokeColor = '#e61c1c'; }
      else if (skill.level === 'VETERANO') { rowClass = 'veterano-row'; strokeColor = '#a855f7'; }
      else if (skill.level === 'TREINADO') { rowClass = 'trained-row'; strokeColor = '#c2a678'; }

      const iconSVG = skill.icon || genericIcon;

      const div = document.createElement('div');
      div.className = `skill-row ${rowClass}`;
      div.dataset.id = skill.id;
      div.dataset.name = skill.name;
      div.dataset.level = skill.level;
      
      div.innerHTML = `
        <div class="skill-name-col">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="${strokeColor}" stroke-width="2">${iconSVG}</svg>
          <span class="skill-name">${skill.name}</span>
        </div>
        <span class="skill-bonus">+ ${skill.bonus}</span>
        <span class="skill-level">${skill.level}</span>
        <div class="skill-edit-btn" title="Editar Perícia"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></div>
      `;

      div.onclick = (e: MouseEvent) => {
        if ((e.target as HTMLElement).closest('.skill-edit-btn')) abrirEditorDePericia(skill.id);
        else realizarRolagem(skill.name, skill.bonus, false);
      };

      skillsListDOM.appendChild(div);
    });

    const searchInput = document.getElementById('skills-search') as HTMLInputElement | null;
    if(searchInput) searchInput.dispatchEvent(new Event('input'));
  }

  const btnAddSkill = document.getElementById('btn-add-skill');
  const btnSaveSkill = document.getElementById('btn-save-skill');
  const btnDeleteSkill = document.getElementById('btn-delete-skill');

  function abrirEditorDePericia(id: string | null) {
    const inId = document.getElementById('in-skill-id') as HTMLInputElement | null;
    const inName = document.getElementById('in-skill-name') as HTMLInputElement | null;
    const inBonus = document.getElementById('in-skill-bonus') as HTMLInputElement | null;
    const inLevel = document.getElementById('in-skill-level') as HTMLSelectElement | null;
    const title = document.getElementById('modal-skill-title') as HTMLElement | null;
    
    if(!inId || !inName || !inBonus || !inLevel || !title) return;

    if (id) {
      const skill = currentSkills.find(s => s.id === id);
      if(skill) {
        title.textContent = 'EDITAR PERÍCIA'; inId.value = skill.id; inName.value = skill.name;
        inBonus.value = skill.bonus.toString(); inLevel.value = skill.level;
        if(btnDeleteSkill) btnDeleteSkill.style.display = 'block';
      }
    } else {
      title.textContent = 'NOVA PERÍCIA'; inId.value = ''; inName.value = ''; inBonus.value = '0';
      inLevel.value = 'NÃO TREINADO'; if(btnDeleteSkill) btnDeleteSkill.style.display = 'none';
    }
    abrirModal('modal-skill-editor');
  }

  if (btnAddSkill) btnAddSkill.onclick = () => abrirEditorDePericia(null);

  if (btnSaveSkill) {
    btnSaveSkill.onclick = () => {
      const inId = (document.getElementById('in-skill-id') as HTMLInputElement).value;
      const inName = (document.getElementById('in-skill-name') as HTMLInputElement).value.trim() || 'Nova Perícia';
      const inBonus = parseInt((document.getElementById('in-skill-bonus') as HTMLInputElement).value, 10) || 0;
      const inLevel = (document.getElementById('in-skill-level') as HTMLSelectElement).value as FichaSkill['level'];

      if (inId) {
        const index = currentSkills.findIndex(s => s.id === inId);
        if(index > -1) { currentSkills[index].name = inName; currentSkills[index].bonus = inBonus; currentSkills[index].level = inLevel; }
      } else {
        currentSkills.push({ id: 'sk_' + Date.now().toString(), name: inName, bonus: inBonus, level: inLevel, icon: genericIcon });
      }

      localStorage.setItem('ordem_skills_list_v4', JSON.stringify(currentSkills));
      renderizarPericias(); fecharTodosModais();
    };
  }

  if (btnDeleteSkill) {
    btnDeleteSkill.onclick = () => {
      const inId = (document.getElementById('in-skill-id') as HTMLInputElement).value;
      if (inId) {
        currentSkills = currentSkills.filter(s => s.id !== inId);
        localStorage.setItem('ordem_skills_list_v4', JSON.stringify(currentSkills));
        renderizarPericias(); fecharTodosModais();
      }
    };
  }

  carregarPericiasDOM();

  const searchInputDashboard = document.getElementById('skills-search') as HTMLInputElement | null;
  const tabs = document.querySelectorAll('#skills-tabs .tab') as NodeListOf<HTMLElement>;

  if (searchInputDashboard) {
    searchInputDashboard.addEventListener('input', () => {
      const searchTerm = searchInputDashboard.value.toLowerCase();
      const activeTab = document.querySelector('#skills-tabs .tab.active')?.getAttribute('data-filter') || 'TODAS';
      
      document.querySelectorAll('.skill-row').forEach(row => {
        const r = row as HTMLElement;
        const skillName = r.dataset.name?.toLowerCase() || '';
        const skillLevel = r.dataset.level || '';
        const matchesSearch = skillName.includes(searchTerm);
        
        let matchesTab = activeTab === 'TODAS' || activeTab === skillLevel;
        if(activeTab === 'TREINADO' && skillLevel === 'VETERANO') matchesTab = true; 

        r.style.display = (matchesSearch && matchesTab) ? 'grid' : 'none';
      });
    });
  }

  tabs.forEach((tab) => {
    (tab as HTMLElement).onclick = () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      if (searchInputDashboard) searchInputDashboard.dispatchEvent(new Event('input'));
    };
  });


  // --- 6. ROLAGENS (D20) E ATRIBUTOS ---
  const rollResult = document.querySelector('.roll-result') as HTMLElement | null;
  const d20ValueDisplay = document.querySelector('.d20-value') as HTMLElement | null;
  const mathEquationContainer = document.querySelector('.math-equation') as HTMLElement | null;
  const successAlert = document.querySelector('.success-alert') as HTMLElement | null;
  const alertTitle = document.querySelector('.alert-title') as HTMLElement | null;
  const alertSub = document.querySelector('.alert-sub') as HTMLElement | null;

  function resetAlertClasses() {
    if (successAlert) successAlert.classList.remove('alert-success', 'alert-fail', 'alert-neutral');
  }

  function showRollPanel() {
    if (rollResult) {
      rollResult.style.display = 'flex'; rollResult.style.opacity = '0'; rollResult.style.transform = 'translateY(-10px)';
      setTimeout(() => { rollResult.style.opacity = '1'; rollResult.style.transform = 'translateY(0)'; }, 50);
    }
  }

  function realizarRolagem(nomeAcao: string, bonus: number, isWeapon: boolean) {
    if (!rollResult) return;
    const d20Roll = Math.floor(Math.random() * 20) + 1;
    const total = d20Roll + bonus;

    if (d20ValueDisplay) d20ValueDisplay.textContent = d20Roll.toString();
    if (mathEquationContainer) mathEquationContainer.innerHTML = `<span class="math-op">+</span><div class="math-num-bg"><span class="math-num">${bonus}</span></div><span class="math-op">=</span><span class="math-total">${total}</span>`;

    resetAlertClasses();
    let critTarget = 20;
    if (isWeapon) {
      const critText = localStorage.getItem('ordem_weapon_crit') || '14';
      critTarget = parseInt(critText) || 14;
    }

    if (alertTitle && alertSub && successAlert) {
      if (d20Roll >= critTarget) { 
        alertTitle.textContent = isWeapon ? "ACERTOU!" : "EXTREMO!"; alertSub.textContent = isWeapon ? "Sucesso Crítico" : `Perícia: ${nomeAcao}`; successAlert.classList.add('alert-success');
      } else if (d20Roll === 1) {
        alertTitle.textContent = "DESASTRE!"; alertSub.textContent = isWeapon ? "Falha Crítica" : `Perícia: ${nomeAcao}`; successAlert.classList.add('alert-fail');
      } else {
        alertTitle.textContent = "SUCESSO"; alertSub.textContent = isWeapon ? "Ataque Normal" : `Perícia: ${nomeAcao}`; successAlert.classList.add('alert-neutral');
      }
    }
    showRollPanel();
  }

  function realizarRolagemAtributo(nomeAcao: string, valorAtributo: number) {
    if (!rollResult) return;
    const isDesvantagem = valorAtributo <= 0;
    const qtdDados = isDesvantagem ? 2 : valorAtributo;
    const rolagens: number[] = [];
    
    for(let i = 0; i < qtdDados; i++) rolagens.push(Math.floor(Math.random() * 20) + 1);
    const resultadoFinal = isDesvantagem ? Math.min(...rolagens) : Math.max(...rolagens);

    if (d20ValueDisplay) d20ValueDisplay.textContent = resultadoFinal.toString();
    if (mathEquationContainer) {
      const labelOp = isDesvantagem ? 'PIOR' : 'MAIOR';
      mathEquationContainer.innerHTML = `
        <div class="math-num-bg" title="Dados: [${rolagens.join(', ')}]"><span class="math-num" style="font-size: 26px;">${qtdDados}d</span></div>
        <span class="math-op" style="font-size: 14px; margin: 0 10px; color: var(--text-muted);">${labelOp}</span>
        <span class="math-total">${resultadoFinal}</span>
      `;
    }

    resetAlertClasses();
    if (alertTitle && alertSub && successAlert) {
      if (resultadoFinal === 20) {
        alertTitle.textContent = "EXTREMO!"; alertSub.textContent = `Atributo: ${nomeAcao}`; successAlert.classList.add('alert-success');
      } else if (resultadoFinal === 1) {
        alertTitle.textContent = "DESASTRE!"; alertSub.textContent = `Atributo: ${nomeAcao}`; successAlert.classList.add('alert-fail');
      } else {
        alertTitle.textContent = "RESULTADO"; alertSub.textContent = `Atributo: ${nomeAcao}`; successAlert.classList.add('alert-neutral');
      }
    }
    showRollPanel();
  }

  document.querySelectorAll('.attr-node').forEach((node) => {
    (node as HTMLElement).onclick = () => {
      const nome = node.querySelector('.attr-name')?.textContent || 'ATRIBUTO';
      const valor = parseInt(node.querySelector('.attr-val')?.textContent || '1', 10);
      realizarRolagemAtributo(nome, valor);
    };
  });

  const rollBtnWpn = document.getElementById('btn-roll-weapon');
  if (rollBtnWpn) rollBtnWpn.onclick = () => {
    const dStr = document.getElementById('weapon-stat-dano')?.textContent || '+ 12';
    const parts = dStr.split('+');
    const bonus = parseInt(parts.length > 1 ? parts[1] : parts[0]) || 0;
    realizarRolagem(document.getElementById('weapon-name-val')?.textContent || "Arma", bonus, true);
  };

  // --- 7. CALCULADORA DE PV/SAN/PE ---
  document.querySelectorAll('.main-status').forEach((box) => {
    const boxEl = box as HTMLElement;
    const currentSpan = boxEl.querySelector('.status-current') as HTMLElement | null;
    const input = boxEl.querySelector('.status-input') as HTMLInputElement | null;
    const mathGroup = boxEl.querySelector('.status-math-group') as HTMLElement | null;
    const statusType = boxEl.dataset.status || '';

    if (currentSpan && input && mathGroup) {
      const salvo = localStorage.getItem(`ordem_status_${statusType}`);
      if (salvo) currentSpan.textContent = salvo;

      currentSpan.onclick = () => { mathGroup.style.display = 'none'; input.style.display = 'block'; input.value = ''; input.focus(); };

      const saveValue = () => {
        const valStr = input.value.trim();
        let currentVal = parseInt(currentSpan.textContent || '0', 10);
        if (valStr !== '') {
          if (valStr.startsWith('-')) {
            let damage = Math.abs(parseInt(valStr, 10));
            if (statusType === 'pv') damage = Math.max(0, damage - 22);
            currentVal -= damage;
          } else if (valStr.startsWith('+')) {
            const gain = parseInt(valStr, 10);
            if (!isNaN(gain)) currentVal += gain;
          } else {
            const newVal = parseInt(valStr, 10);
            if (!isNaN(newVal)) currentVal = newVal;
          }
          currentSpan.textContent = currentVal.toString();
          localStorage.setItem(`ordem_status_${statusType}`, currentVal.toString());
        }
        input.style.display = 'none'; mathGroup.style.display = 'flex';
      };

      input.onblur = saveValue;
      input.onkeydown = (e: KeyboardEvent) => { if (e.key === 'Enter') saveValue(); };
    }
  });

  // --- 8. ANOTAÇÕES ---
  const editorTitle = document.getElementById('editor-title') as HTMLElement | null;
  const editorContent = document.getElementById('editor-content') as HTMLElement | null;
  const noteCardsContainer = document.querySelector('.note-cards-container') as HTMLElement | null;
  
  if (editorTitle && editorContent && noteCardsContainer) {
    function salvarNotasNoStorage() {
      const cards = noteCardsContainer!.querySelectorAll('.nc-card');
      const notas: any[] = [];
      cards.forEach((card) => {
        const c = card as HTMLElement;
        notas.push({
          title: c.querySelector('h4')?.textContent || 'Nova Nota',
          excerpt: c.querySelector('.nc-excerpt')?.textContent || '',
          date: c.querySelector('.nc-date')?.textContent || '',
          tag: c.querySelector('.nc-tag')?.textContent || '',
          fullContent: c.dataset.fullContent || '',
          active: c.classList.contains('active-card')
        });
      });
      localStorage.setItem('ordem_ficha_notas', JSON.stringify(notas));
      const countDisp = document.querySelector('.nl-count');
      if(countDisp) countDisp.textContent = `${notas.length} notas`;
    }

    function attachNoteClick(card: HTMLElement) {
      card.onclick = () => {
        noteCardsContainer!.querySelectorAll('.nc-card').forEach(c => c.classList.remove('active-card'));
        card.classList.add('active-card');
        editorTitle!.textContent = card.querySelector('h4')?.textContent || '';
        editorContent!.innerHTML = card.dataset.fullContent || '';
        salvarNotasNoStorage();
      };
    }

    const notasSalvas = localStorage.getItem('ordem_ficha_notas');
    if (notasSalvas) {
      const notas = JSON.parse(notasSalvas);
      if (notas.length === 0) { editorTitle.textContent = 'Sem anotações'; editorContent.innerHTML = ''; }
      else {
        notas.forEach((nota: any) => {
          const card = document.createElement('div');
          card.className = `nc-card ${nota.active ? 'active-card' : ''}`;
          card.dataset.fullContent = nota.fullContent;
          card.innerHTML = `<div class="nc-header"><h4>${nota.title}</h4></div><p class="nc-excerpt">${nota.excerpt}</p><div class="nc-footer"><span class="nc-date">${nota.date}</span></div>`;
          noteCardsContainer!.appendChild(card);
          attachNoteClick(card);
          if (nota.active) { editorTitle!.textContent = nota.title; editorContent!.innerHTML = nota.fullContent; }
        });
      }
    } else {
      localStorage.setItem('ordem_ficha_notas', JSON.stringify([{ title: "Diário", excerpt: "Início.", date: "Hoje", tag: "• Geral", fullContent: "<p>Início.</p>", active: true }]));
    }

    editorTitle.addEventListener('input', () => { const ac = noteCardsContainer!.querySelector('.active-card'); if (ac) { ac.querySelector('h4')!.textContent = editorTitle.textContent || 'Nota'; salvarNotasNoStorage(); } });
    editorContent.addEventListener('input', () => { const ac = noteCardsContainer!.querySelector('.active-card') as HTMLElement | null; if (ac) { ac.dataset.fullContent = editorContent.innerHTML; const exc = ac.querySelector('.nc-excerpt'); if (exc) exc.textContent = editorContent.innerText.substring(0, 80); salvarNotasNoStorage(); } });

    const btnNovaNota = document.getElementById('btn-nova-nota');
    if(btnNovaNota) {
      btnNovaNota.onclick = () => {
        const c = document.createElement('div'); c.className = 'nc-card active-card'; c.dataset.fullContent = ''; c.innerHTML = `<div class="nc-header"><h4>Nova</h4></div><p class="nc-excerpt">...</p><div class="nc-footer"><span class="nc-date">Hoje</span></div>`;
        noteCardsContainer!.querySelectorAll('.nc-card').forEach(x => x.classList.remove('active-card'));
        noteCardsContainer!.prepend(c); attachNoteClick(c);
        editorTitle!.textContent = 'Nova'; editorContent!.innerHTML = ''; editorTitle!.focus(); salvarNotasNoStorage();
      };
    }

    const btnDelNota = document.getElementById('btn-delete-note');
    if(btnDelNota) {
      btnDelNota.onclick = () => {
        const ac = noteCardsContainer!.querySelector('.active-card');
        if (ac) { ac.remove(); const rem = noteCardsContainer!.querySelectorAll('.nc-card'); if (rem.length > 0) { (rem[0] as HTMLElement).click(); } else { editorTitle!.textContent = ''; editorContent!.innerHTML = ''; } salvarNotasNoStorage(); }
      };
    }
  }

  // --- 9. MODAL GERAL (ITENS E RITUAIS) ---
  const modalGeralOverlay = document.getElementById('details-modal');
  const modalGeralCloseBtn = document.getElementById('modal-close-btn');
  const modalGeralTitle = document.getElementById('modal-title');
  const modalGeralTag = document.getElementById('modal-tag');
  const modalGeralBody = document.getElementById('modal-body');

  function openModalGeral(title: string, tag: string, desc: string) {
    if (!modalGeralOverlay || !modalGeralTitle || !modalGeralTag || !modalGeralBody) return;
    modalGeralTitle.textContent = title; modalGeralTag.textContent = tag; modalGeralBody.innerHTML = desc;
    modalGeralOverlay.style.display = 'flex'; setTimeout(() => { modalGeralOverlay.classList.add('active'); }, 10);
  }

  function closeModalGeral() {
    if (!modalGeralOverlay) return;
    modalGeralOverlay.classList.remove('active');
    setTimeout(() => { modalGeralOverlay.style.display = 'none'; }, 300);
  }

  if (modalGeralCloseBtn) modalGeralCloseBtn.onclick = closeModalGeral;
  if (modalGeralOverlay) modalGeralOverlay.onclick = (e: MouseEvent) => { if (e.target === modalGeralOverlay) closeModalGeral(); };

  document.querySelectorAll('.item-card').forEach((card) => {
    (card as HTMLElement).onclick = () => {
      const name = card.querySelector('.item-name')?.textContent || 'Item';
      const cat = card.querySelector('.item-cat')?.textContent || 'Categoria';
      openModalGeral(name, cat.toUpperCase(), `<p>Detalhes de <strong>${name}</strong>.</p>`);
    };
  });

  document.querySelectorAll('.ritual-card-new').forEach((card) => {
    (card as HTMLElement).onclick = () => {
      const name = card.querySelector('h4')?.textContent || 'Ritual';
      const descHtml = card.querySelector('.ritual-desc-box')?.innerHTML || '<p>Detalhes.</p>';
      openModalGeral(name, 'RITUAL PARANORMAL', descHtml);
    };
  });
}

if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', iniciarFicha); } 
else { iniciarFicha(); }