import { useEffect, useState } from "react";
import { getPregunta } from "../database/db";

export function usePregunta(preguntaId=1) {
    const [preguntaMap, setPregunta] = useState({id:0, pregunta:'', respuesta:'', a:'',b:'',c:''});
    const [isLoading, setIsLoading] = useState(true);
    const [isSelected, setIsSelected] = useState(false);
    const [correcta, setCorrecta] = useState(false);
    const {  id, pregunta, respuesta, ...opciones} = preguntaMap

    useEffect(() => {
        let isMounted = true;
        getPregunta(preguntaId)
          .then((value) => {
            if (!isMounted) return;
            setIsSelected(false);
            setCorrecta(false);
            if (value) {
              setPregunta(value);
            }
            setIsLoading(false);
          })
          .catch((error) => {
            if (__DEV__) {
              console.warn(error);
            }
            if (isMounted) {
              setIsLoading(false);
            }
          });
        return () => {
          isMounted = false;
        };
      }, [preguntaId]);

    return {  id, pregunta, respuesta, opciones ,setPregunta};
}