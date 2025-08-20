import React, { useState } from 'react';

const AppStateThemeLang: React.FC = () => {
  const [theme] = useState<'light' | 'dark'>('dark');
  const [language] = useState<'english' | 'vietnamese'>('vietnamese');

  const style = {
    backgroundColor: theme === 'dark' ? 'black' : 'white',
    color: theme === 'dark' ? 'white' : 'black',
    padding: '20px',
    fontWeight: 'bold',
    fontSize: '20px',
    width: 'fit-content',
    border: '1px solid gray',
  };

  return (
    <div style={style}>
      <p>Nền: {theme === 'dark' ? 'Tối' : 'Sáng'}</p>
      <p>Ngôn ngữ: {language === 'vietnamese' ? 'Tiếng Việt' : 'English'}</p>
    </div>
  );
};

export default AppStateThemeLang;
