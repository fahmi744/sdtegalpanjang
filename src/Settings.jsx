import React, { useState, useEffect } from 'react';
import { getQuestions, saveQuestions } from './questions';

export default function Settings({ onBack }) {
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  
  const [newQuestion, setNewQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [answerIndex, setAnswerIndex] = useState(0);

  useEffect(() => {
    const fetchQuestions = async () => {
      const bank = await getQuestions();
      setQuestions(bank);
      setIsLoading(false);
    };
    fetchQuestions();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveQuestions(questions);
      alert('Soal berhasil disimpan ke Cloud Firebase!');
    } catch (e) {
      alert('Gagal menyimpan soal, periksa koneksi internet.');
    }
    setIsSaving(false);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newQuestion || options.some(opt => !opt)) {
      alert('Mohon isi semua kolom pertanyaan dan pilihan!');
      return;
    }
    
    const newQ = {
      id: Date.now(),
      question: newQuestion,
      options: [...options],
      answerIndex
    };
    
    setQuestions(prev => [...prev, newQ]);
    
    // Reset form
    setNewQuestion('');
    setOptions(['', '', '', '']);
    setAnswerIndex(0);
  };

  const handleDelete = (id) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  if (isLoading) {
    return (
      <div style={{ padding: '2rem', backgroundColor: '#1a1a1a', minHeight: '100vh', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <h1 style={{ color: '#FFEB3B' }}>Memuat Soal dari Cloud...</h1>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', backgroundColor: '#1a1a1a', minHeight: '100vh', width: '100vw', overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '3rem', margin: 0 }}>Pengaturan Bank Soal</h1>
        <button onClick={onBack} style={{ fontSize: '1.5rem', padding: '0.5rem 1.5rem' }}>Kembali</button>
      </div>

      <div style={{ display: 'flex', gap: '2rem', textAlign: 'left' }}>
        {/* Form Tambah Soal */}
        <div style={{ flex: 1, backgroundColor: '#333', padding: '2rem', borderRadius: '16px' }}>
          <h2>Tambah Soal Baru</h2>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Pertanyaan:</label>
              <input 
                type="text" 
                value={newQuestion}
                onChange={e => setNewQuestion(e.target.value)}
                style={{ width: '100%', padding: '0.5rem', fontSize: '1.2rem', borderRadius: '8px' }}
              />
            </div>
            
            {options.map((opt, idx) => (
              <div key={idx}>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Pilihan {idx + 1}:</label>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <input 
                    type="text" 
                    value={opt}
                    onChange={e => handleOptionChange(idx, e.target.value)}
                    style={{ flex: 1, padding: '0.5rem', fontSize: '1.2rem', borderRadius: '8px' }}
                  />
                  <input 
                    type="radio" 
                    name="correctAnswer" 
                    checked={answerIndex === idx}
                    onChange={() => setAnswerIndex(idx)}
                    style={{ transform: 'scale(1.5)' }}
                  /> Benar
                </div>
              </div>
            ))}
            
            <button type="submit" style={{ marginTop: '1rem', backgroundColor: '#4CAF50', borderColor: '#4CAF50' }}>
              Tambah Ke Daftar
            </button>
          </form>
        </div>

        {/* Daftar Soal */}
        <div style={{ flex: 1, backgroundColor: '#222', padding: '2rem', borderRadius: '16px', maxHeight: '70vh', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2>Daftar Soal ({questions.length})</h2>
            <button disabled={isSaving} onClick={handleSave} style={{ fontSize: '1.2rem', padding: '0.5rem 1rem', backgroundColor: '#1E88E5', borderColor: '#1E88E5', opacity: isSaving ? 0.5 : 1 }}>
              {isSaving ? 'Menyimpan...' : 'Simpan ke Cloud'}
            </button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {questions.map((q, i) => (
              <div key={q.id} style={{ backgroundColor: '#444', padding: '1rem', borderRadius: '8px', position: 'relative' }}>
                <p style={{ margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>{i + 1}. {q.question}</p>
                <ul style={{ margin: 0, paddingLeft: '1.5rem', fontSize: '1rem' }}>
                  {q.options.map((opt, idx) => (
                    <li key={idx} style={{ color: q.answerIndex === idx ? '#4CAF50' : 'white', fontWeight: q.answerIndex === idx ? 'bold' : 'normal' }}>
                      {opt} {q.answerIndex === idx && '(Benar)'}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => handleDelete(q.id)}
                  style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '1rem', padding: '0.5rem', backgroundColor: '#F44336', borderColor: '#F44336' }}
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
