import { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const TemaContext = createContext();

// renk takımları (hocanın w05'teki theme objesi gibi)
export const temalar = {
  acik: { arkaplan: '#ffffff', yazi: '#000000', kart: '#f2f2f2', cizgi: '#dddddd' },
  koyu: { arkaplan: '#121212', yazi: '#ffffff', kart: '#1e1e1e', cizgi: '#333333' },
};

export function TemaProvider({ children }) {
  const [koyu, setKoyu] = useState(false);
  const [yuklendi, setYuklendi] = useState(false);

  useEffect(() => {
    const yukle = async () => {
      const metin = await AsyncStorage.getItem('koyuTema');
      setKoyu(metin ? JSON.parse(metin) : false);
      setYuklendi(true);
    };
    yukle();
  }, []);

  const degistir = async (deger) => {
    setKoyu(deger);
    await AsyncStorage.setItem('koyuTema', JSON.stringify(deger));
  };

  // kayıtlı tema okunana kadar ekran çizilmesin
  if (!yuklendi) return null;

  const tema = koyu ? temalar.koyu : temalar.acik;

  return (
    <TemaContext.Provider value={{ koyu, tema, degistir }}>
      {children}
    </TemaContext.Provider>
  );
}
