import React, { useState } from 'react';
import { Header } from './components/Header';
import { Input } from './components/Input';
import { RadioGroup } from './components/RadioGroup';
import { NpsScale } from './components/NpsScale';
import { QRCodeGenerator } from './components/QRCodeGenerator';
import { INITIAL_DATA, OPTIONS, FeedbackData } from './types';
import { submitToGoogleSheets, IS_DEMO } from './services/googleSheetService';
import { generateThankYouMessage } from './services/aiService';
import { Send, CheckCircle, Lock, QrCode, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FeedbackData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showQrCode, setShowQrCode] = useState(false);
  const [aiMessage, setAiMessage] = useState<string>('');

  const handleChange = (field: keyof FeedbackData, value: string | number) => {
    let finalValue = value;

    if (field === 'contactDob' && typeof value === 'string') {
        const digits = value.replace(/\D/g, '');
        const truncated = digits.slice(0, 4);
        if (truncated.length > 2) {
            finalValue = `${truncated.slice(0, 2)}/${truncated.slice(2)}`;
        } else {
            finalValue = truncated;
        }
    }
    setFormData(prev => ({ ...prev, [field]: finalValue }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const requiredFields = [
        formData.schoolName,
        formData.tripDate,
        formData.destination,
        formData.gradeLevel,
        formData.planningRating,
        formData.teamRating,
        formData.pedagogicalRating,
        formData.safetyRating,
        formData.facilitiesRating,
        formData.foodRating,
        formData.monitorsRating
    ];

    const isAnyFieldEmpty = requiredFields.some(field => field === '') || formData.npsScore === null;

    if (isAnyFieldEmpty) {
      alert("Por favor, preencha TODOS os campos obrigatórios antes de enviar.");
      return;
    }

    setIsSubmitting(true);

    try {
      const sheetSuccess = await submitToGoogleSheets(formData);
      if (sheetSuccess) {
        const message = await generateThankYouMessage(formData.contactName || 'Professor(a)', formData.comments);
        setAiMessage(message);
        setIsSuccess(true);
        window.scrollTo(0, 0);
      } else {
        alert("Houve um erro ao enviar. Por favor, tente novamente.");
      }
    } catch (error) {
      console.error(error);
      alert("Erro inesperado. Verifique sua conexão.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-pati-bg flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border-t-4 border-pati">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-pati w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Feedback Enviado!</h2>
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 my-6 text-left">
            <p className="text-gray-700 italic font-medium leading-relaxed">"{aiMessage}"</p>
          </div>
          <p className="text-gray-500 text-sm mb-8">Seus dados foram salvos com segurança.</p>
          <button onClick={() => window.location.reload()} className="w-full py-3 bg-pati text-white rounded-xl font-semibold shadow-lg hover:bg-pati-dark transition-colors">
            Enviar Outro Feedback
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header />
      <main className="max-w-xl mx-auto px-4 -mt-10 relative z-20">
        {IS_DEMO && (
          <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-700 p-4 mb-6 rounded-r shadow-sm flex items-start">
            <AlertTriangle className="flex-shrink-0 mr-3" size={20} />
            <div>
              <p className="font-bold text-sm">Modo de Teste</p>
              <p className="text-xs mt-1">A planilha não está conectada.</p>
            </div>
          </div>
        )}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6 border-l-4 border-pati">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Olá, Professor(a)!</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            Sua opinião é fundamental para a Patitour. Queremos que cada estudo do meio seja inesquecível.
            Este formulário é rápido e suas respostas são <strong>TOTALMENTE SIGILOSAS</strong>.
          </p>
          <div className="flex items-center text-xs text-gray-500 bg-gray-100 p-2 rounded-lg">
            <Lock size={14} className="mr-2" /> Dados confidenciais lidos exclusivamente pela Pati.
          </div>
        </div>
        <div className="flex justify-end mb-4">
            <button onClick={() => setShowQrCode(!showQrCode)} className="flex items-center text-xs text-pati font-medium hover:underline opacity-70">
                <QrCode size={14} className="mr-1" /> {showQrCode ? 'Ocultar QR Code' : 'Gerar QR Code'}
            </button>
        </div>
        {showQrCode && (<div className="mb-6 animate-fade-in"><QRCodeGenerator /></div>)}
        <form onSubmit={handleSubmit} className="space-y-6">
          <section>
            <h3 className="text-lg font-bold text-pati-dark mb-4 border-b pb-2">Informações da Viagem</h3>
            <div className="bg-white p-5 rounded-xl shadow-sm space-y-2">
              <Input label="Nome da Escola *" value={formData.schoolName} onChange={(e) => handleChange('schoolName', e.target.value)} required placeholder="Ex: Colégio Girassol" />
              <Input label="Data da Viagem *" type="date" value={formData.tripDate} onChange={(e) => handleChange('tripDate', e.target.value)} required />
              <Input label="Destino *" value={formData.destination} onChange={(e) => handleChange('destination', e.target.value)} placeholder="Ex: Sítio do Pica-Pau Amarelo" required />
               <Input label="Ano/Série dos alunos *" value={formData.gradeLevel} onChange={(e) => handleChange('gradeLevel', e.target.value)} placeholder="Ex: 5º Ano Fundamental" required />
            </div>
          </section>
          <section>
            <h3 className="text-lg font-bold text-pati-dark mb-4 border-b pb-2">Avaliação da Experiência</h3>
            <RadioGroup label="Como você avalia o processo de planejamento e organização da Patitour antes da viagem?" name="planning" options={OPTIONS.planning} value={formData.planningRating} onChange={(val) => handleChange('planningRating', val)} required />
            <RadioGroup label="A equipe Patitour (guias, coordenadores) demonstrou profissionalismo e cuidado?" name="team" options={OPTIONS.team} value={formData.teamRating} onChange={(val) => handleChange('teamRating', val)} required />
            <RadioGroup label="O roteiro e as atividades atenderam aos objetivos pedagógicos?" name="pedagogical" options={OPTIONS.pedagogical} value={formData.pedagogicalRating} onChange={(val) => handleChange('pedagogicalRating', val)} required />
            <RadioGroup label="A segurança e o bem-estar dos alunos foram garantidos?" name="safety" options={OPTIONS.safety} value={formData.safetyRating} onChange={(val) => handleChange('safetyRating', val)} required />
            <NpsScale value={formData.npsScore} onChange={(val) => handleChange('npsScore', val)} />
            <div className="mb-8 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <label className="block text-md font-semibold text-gray-800 mb-2">Deixe aqui seus comentários, sugestões ou elogios:</label>
                <textarea className="w-full p-3 border border-gray-300 rounded-lg h-32 outline-none focus:ring-2 focus:ring-pati" placeholder="Escreva sua mensagem para a Pati..." value={formData.comments} onChange={(e) => handleChange('comments', e.target.value)} />
            </div>
          </section>
          <section>
            <h3 className="text-lg font-bold text-pati-dark mb-4 border-b pb-2">Local e Serviços</h3>
            <RadioGroup label="A estrutura física do local (limpeza, conservação, segurança) atendeu às expectativas?" name="facilities" options={OPTIONS.facilities} value={formData.facilitiesRating} onChange={(val) => handleChange('facilitiesRating', val)} required />
            <RadioGroup label="Como você avalia a alimentação oferecida?" name="food" options={OPTIONS.food} value={formData.foodRating} onChange={(val) => handleChange('foodRating', val)} required />
            <RadioGroup label="Os monitores/equipe do local foram atenciosos e didáticos?" name="monitors" options={OPTIONS.monitors} value={formData.monitorsRating} onChange={(val) => handleChange('monitorsRating', val)} required />
          </section>
          <section>
            <h3 className="text-lg font-bold text-pati-dark mb-4 border-b pb-2">Seus Contatos</h3>
            <div className="bg-white p-5 rounded-xl shadow-sm space-y-2">
               <p className="text-xs text-gray-500 mb-4">Para novidades e condições especiais (confidencial).</p>
               <Input label="Seu nome completo (opcional)" value={formData.contactName} onChange={(e) => handleChange('contactName', e.target.value)} />
              <Input label="Seu melhor e-mail (opcional)" type="email" value={formData.contactEmail} onChange={(e) => handleChange('contactEmail', e.target.value)} />
               <Input label="Whatsapp com DDD (opcional)" type="tel" value={formData.contactWhatsapp} onChange={(e) => handleChange('contactWhatsapp', e.target.value)} placeholder="(11) 99999-9999" />
               <div className="grid grid-cols-2 gap-4">
                <Input label="Nascimento (opcional)" value={formData.contactDob} onChange={(e) => handleChange('contactDob', e.target.value)} placeholder="DD/MM" maxLength={5} />
                <Input label="Matéria/Área (opcional)" value={formData.contactSubject} onChange={(e) => handleChange('contactSubject', e.target.value)} placeholder="Ex: História" />
               </div>
            </div>
          </section>
          <button type="submit" disabled={isSubmitting} className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-xl flex items-center justify-center space-x-2 transition-all transform active:scale-95 ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-pati hover:bg-pati-dark'}`}>
            {isSubmitting ? <span>Enviando...</span> : <><Send size={20} /><span>Enviar Feedback</span></>}
          </button>
          <p className="text-center text-xs text-gray-400 pb-8">Patitour © {new Date().getFullYear()}</p>
        </form>
      </main>
    </div>
  );
};
export default App;