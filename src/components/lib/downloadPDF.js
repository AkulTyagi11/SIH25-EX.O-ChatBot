import jsPDF from "jspdf";

export function downloadChatAsPDF(messages, filename = "chat.pdf") {
    const doc = new jsPDF();
    let y = 10;
    doc.setFontSize(12);
    messages.forEach((msg, i) => {
        const sender = msg.sender === 'user' || msg.role === 'user' ? 'You' : 'Bot';
        const content = msg.content || '';
        const lines = doc.splitTextToSize(`${sender}: ${content}`, 180);
        if (y + lines.length * 8 > 280) {
            doc.addPage();
            y = 10;
        }
        doc.text(lines, 10, y);
        y += lines.length * 8 + 4;
    });
    doc.save(filename);
}
