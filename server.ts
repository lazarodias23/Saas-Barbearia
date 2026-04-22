import express from 'express';
import { createServer as createViteServer } from 'vite';
import { PrismaClient } from '@prisma/client';
import path from 'path';
import { addMinutes, isBefore, isAfter, parseISO, isSameDay } from 'date-fns';

const app = express();
const PORT = 3000;
const prisma = new PrismaClient();

app.use(express.json());

// --- LÓGICA DE CÁLCULO DE SLOTS REQUESTED BY USER ---
// Input: dataEscolhida, businessId, serviceId
// Retorna os slots disponíveis para o dia, considerando a duração do serviço e horários ocupados.
app.post('/api/slots', async (req, res) => {
  try {
    const { date, businessId, duration } = req.body;
    
    if (!date || !businessId || !duration) {
       res.status(400).json({ error: 'Missing required parameters' });
       return;
    }

    const targetDate = new Date(date);
    
    // Buscar todos os agendamentos confirmados para esse salão neste dia
    // Nota: Numa aplicação real, a jornada de trabalho viria do banco (tabela BusinessHours)
    // Estamos fixando das 09:00 às 18:00 para o exemplo.
    const startOfDayStr = `${date}T00:00:00.000Z`;
    const endOfDayStr = `${date}T23:59:59.999Z`;

    const existingBookings = await prisma.booking.findMany({
      where: {
        businessId,
        status: 'CONFIRMED',
        startTime: {
          gte: new Date(startOfDayStr),
          lte: new Date(endOfDayStr)
        }
      }
    });

    // Jornada de trabalho (Ex: 09:00 às 18:00)
    const workStart = new Date(`${date}T09:00:00.000Z`);
    const workEnd = new Date(`${date}T18:00:00.000Z`);

    const availableSlots = [];
    let currentSlot = workStart;

    while (isBefore(addMinutes(currentSlot, duration), workEnd) || addMinutes(currentSlot, duration).getTime() === workEnd.getTime()) {
      const slotEnd = addMinutes(currentSlot, duration);

      // Checa se há conflito com algum agendamento existente
      const hasConflict = existingBookings.some(booking => {
        const bookingStart = new Date(booking.startTime);
        const bookingEnd = new Date(booking.endTime);
        
        // Sobreposição verdadeira se:
        // (slotStart < bookingEnd) && (slotEnd > bookingStart)
        return (currentSlot.getTime() < bookingEnd.getTime()) && (slotEnd.getTime() > bookingStart.getTime());
      });

      if (!hasConflict) {
        availableSlots.push(currentSlot.toISOString());
      }

      // Avança a cada 15, 30 ou baseado na duração (aqui avançamos a cada 30 min por padrão ou duraçao)
      currentSlot = addMinutes(currentSlot, 30);
    }

    res.json({ slots: availableSlots });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to calculate slots' });
  }
});

app.get('/api/business/:slug', async (req, res) => {
  try {
    const business = await prisma.business.findUnique({
      where: { slug: req.params.slug },
      include: { services: true }
    });
    
    if(!business) {
      res.status(404).json({ error: 'Business not found' });
      return;
    }
    
    res.json(business);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
