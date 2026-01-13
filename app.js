import React, { useState, useEffect, useMemo } from 'react';
import ReactDOM from 'react-dom/client';
import htm from 'htm';
import { 
    LayoutDashboard, 
    Send, 
    MessageSquare, 
    Settings, 
    Smartphone, 
    Bell, 
    LogOut,
    Menu,
    Database,
    Zap
} from 'lucide-react';
import { INITIAL_MESSAGES } from './constants.js';
import { NavItem } from './components/NavItem.js';
import { DashboardView } from './components/Dashboard.js';
import { MessagesView } from './components/Messages.js';
import { ComposeView } from './components/Compose.js';
import { DevicesView } from './components/Devices.js';
import { SettingsView } from './components/Settings.js';

const html = htm.bind(React.createElement);

// removed const INITIAL_MESSAGES = [...]
// removed const DATA_CHART = [...]

function App() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [notifications, setNotifications] = useState(3);
    const [isSending, setIsSending] = useState(false);

    const handleSendMessage = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newMessage = {
            id: messages.length + 1,
            to: formData.get('to'),
            text: formData.get('message'),
            status: 'sent',
            time: 'Agora'
        };
        setIsSending(true);
        setTimeout(() => {
            setMessages([newMessage, ...messages]);
            setIsSending(false);
            e.target.reset();
            setActiveTab('messages');
        }, 1500);
    };

    return html`
        <div className="flex h-screen bg-slate-50">
            <aside className="${isSidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-white transition-all duration-300 ease-in-out flex flex-col shadow-2xl z-20">
                <div className="p-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                        <${Zap} className="text-white fill-white" size=${24} />
                    </div>
                    ${isSidebarOpen && html`<span className="font-bold text-xl tracking-tight">SMS PRO</span>`}
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">
                    <${NavItem} icon=${html`<${LayoutDashboard} size=${20}/>`} label="Dashboard" active=${activeTab === 'dashboard'} onClick=${() => setActiveTab('dashboard')} collapsed=${!isSidebarOpen} />
                    <${NavItem} icon=${html`<${MessageSquare} size=${20}/>`} label="Mensagens" active=${activeTab === 'messages'} onClick=${() => setActiveTab('messages')} collapsed=${!isSidebarOpen} />
                    <${NavItem} icon=${html`<${Send} size=${20}/>`} label="Enviar SMS" active=${activeTab === 'compose'} onClick=${() => setActiveTab('compose')} collapsed=${!isSidebarOpen} />
                    <${NavItem} icon=${html`<${Smartphone} size=${20}/>`} label="Dispositivos" active=${activeTab === 'devices'} onClick=${() => setActiveTab('devices')} collapsed=${!isSidebarOpen} />
                    <${NavItem} icon=${html`<${Database} size=${20}/>`} label="Logs de API" active=${activeTab === 'logs'} onClick=${() => setActiveTab('logs')} collapsed=${!isSidebarOpen} />
                    <div className="pt-4 border-t border-slate-800 mt-4">
                        <${NavItem} icon=${html`<${Settings} size=${20}/>`} label="Configurações" active=${activeTab === 'settings'} onClick=${() => setActiveTab('settings')} collapsed=${!isSidebarOpen} />
                    </div>
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button className="flex items-center gap-3 w-full p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                        <${LogOut} size=${20} />
                        ${isSidebarOpen && html`<span>Sair</span>`}
                    </button>
                </div>
            </aside>

            <main className="flex-1 flex flex-col overflow-hidden">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
                    <div className="flex items-center gap-4">
                        <button onClick=${() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                            <${Menu} size=${20} />
                        </button>
                        <h2 className="text-lg font-semibold text-slate-800 capitalize">${activeTab}</h2>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full border border-green-100">
                            <div className="w-2 h-2 bg-green-500 rounded-full status-pulse"></div>
                            <span className="text-xs font-medium uppercase tracking-wider">Servidor Online</span>
                        </div>
                        <div className="relative cursor-pointer">
                            <${Bell} className="text-slate-400 hover:text-slate-600" size=${20} />
                            ${notifications > 0 && html`<span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white">${notifications}</span>`}
                        </div>
                        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium text-slate-900">Admin User</p>
                                <p className="text-xs text-slate-500">Plan: Premium</p>
                            </div>
                            <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" />
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-8">
                    ${activeTab === 'dashboard' && html`<${DashboardView} messages=${messages} />`}
                    ${activeTab === 'messages' && html`<${MessagesView} messages=${messages} />`}
                    ${activeTab === 'compose' && html`<${ComposeView} onSend=${handleSendMessage} isSending=${isSending} />`}
                    ${activeTab === 'settings' && html`<${SettingsView} />`}
                    ${activeTab === 'devices' && html`<${DevicesView} />`}
                    ${activeTab === 'logs' && html`<div className="p-12 text-center text-slate-500">Logs da API - Em breve</div>`}
                </div>
            </main>
        </div>
    `;
}

// removed const NavItem = (...) => html`...`
// removed const DashboardView = (...) => html`...`
// removed const StatCard = (...) => html`...`
// removed const MessagesView = (...) => html`...`
// removed const ComposeView = (...) => html`...`
// removed const DevicesView = (...) => html`...`
// removed const SettingsView = (...) => html`...`

ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`);