import { data } from './data.js';
import { Serie } from './serie.js';

document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app')!;
    
    // Crear tabla
    const table = document.createElement('table');
    table.innerHTML = `
        <thead>
            <tr>
                <th>#</th>
                <th>Name</th>
                <th>Channel</th>
                <th>Seasons</th>
            </tr>
        </thead>
        <tbody>
            ${data.map(serie => `
                <tr>
                    <td>${serie.id}</td>
                    <td><a href="${serie.url}" target="_blank">${serie.name}</a></td>
                    <td>${serie.channel}</td>
                    <td>${serie.seasons}</td>
                </tr>
            `).join('')}
        </tbody>
    `;

    // Calcular promedio
    const average = data.reduce((sum, serie) => sum + serie.seasons, 0) / data.length;
    
    // Agregar footer
    const tfoot = document.createElement('tfoot');
    tfoot.innerHTML = `
        <tr>
            <td colspan="4">Seasons average: ${average.toFixed(2)}</td>
        </tr>
    `;
    table.appendChild(tfoot);

    app.appendChild(table);
});