import { useState } from "react";

type usuario = {
    id: number;
    nome: string;
    email: string;
}

type Props = {
    usuario: usuario;
}

export default function ExcluirClient({usuario}: Props) {
    return(
        <div></div>
    );
}