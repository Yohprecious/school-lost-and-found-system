
import { Item, Conversation } from './types';

export const MOCK_ITEMS: Item[] = [
  {
    id: '1',
    name: 'Blue Hydroflask',
    type: 'found',
    category: 'Electronics',
    location: 'Main Library, 2nd Floor',
    date: 'Oct 12, 2023',
    description: 'Found this hydroflask near the library entrance. It has a distinctive sticker on it.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQ58AljkJMcMsOv5s4BJUhod-rCcF71q9wrxMFtL1uwryF_7d7EfU2xXwuPwuK8a3-gP6pEBmPp9nhafxIYgBxIhUnKgUK7x0CeSH0njrw88D--2KhQ6Vi3yltbZlHt30UJ8PP3rbcKBVKtevpBOz25kt-qfsLzsb54rnsIbbaIPB_hSzM_Epx3UJAN12wuZ5BjwnH8nv-OIEZS-gR11HIuSQ9vYY91gPKPm9RikZdJp1gLI9UJ_OAvCgzTr_kjIm5FW8fXehiyzBJ',
    status: 'active'
  },
  {
    id: '2',
    name: 'Calculus Textbook',
    type: 'lost',
    category: 'Books',
    location: 'Science Hall, Lab 3',
    date: 'Oct 10, 2023',
    description: 'Advanced Calculus 101, Grade 12.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhWZ7HC5hw_Fj-W32p8xKHWJ2Xkafwmi7E_FqI8Z4w5973BsMh5JhkMLJCm_q6i6nWqDbjBcmGNZXNC4yRKdEQI0h-xtCiYScleWUJha4V0BCAeqZ2FQ6xUvMQ3LlRC2HUHFMWPszaXj7bnCA_gW6b0yCiSNxzGCT8oec5W8QJ9IP2Lo24xaMuIQ0BFrmV2OCM1mjrkyLbMsymB9gYNL3djXsRdM0XrPBrvofMgFwYwR1nVUVFUBNkWfGURsexW647gzKLYaT0m-HR',
    status: 'active'
  },
  {
    id: '3',
    name: 'House Keys',
    type: 'found',
    category: 'Personal',
    location: 'Cafeteria, Table 4',
    date: 'Oct 09, 2023',
    description: 'Set of house keys on a metal ring.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlo-68bQapIDMT3f3NexWIuAB9YQHW82yz0O7pnDtMGHjpYtweTyBLcKoKliH36ateQb2gYLiHeLODPdhpVoqcuwWO0HULHKMQUadXZZIJ2Swn9P5i_tisUD5Ln1raCiABoNBI464dgDv_QgCGPX3ISE0vPrduASXiH3GLWoOfk6CrRpd76ACrlR7SV8y_6quaCDsiOu9Ee6paw5FfVPKfrwmq3794xvH67kqmvvhUtJ1w-faGel1D1rV81GjvE1-omLuE3zS2iGGT',
    status: 'active'
  },
  {
    id: '4',
    name: 'MacBook Pro 13"',
    type: 'lost',
    category: 'Electronics',
    location: 'Library, Study Room B',
    date: 'Oct 08, 2023',
    description: 'Silver Apple Macbook laptop closed on a desk.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjtPETkCX26v343VNpJad7IF1sqZAtMUs5qMu-edKaaRKgOp_VoYuggAAgZneX_VtQ_ang5W_0IlZ0QoyhkrxFVQR-8P40ZTr8tx_5WzxKrB7eUTtAFq1F_o8yyGVilxULCO5ml6JBD7tO9HTvcqJ3FTBmy82BlEfUWcia4mEu68GXg0woJ61HwDgyDU95ssY17uc3EI4WwZmY9ZlQ15gglltTiNWSENTEQH_5zqSkRyKCJn0H4uzAVACuYKKS7rPE6yQj4yf9CaOG',
    status: 'active'
  }
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    itemName: 'Blue Backpack',
    lastMessage: 'I think I left it in the gym...',
    time: '2m',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmgdUNSxupfyr9aXhkNdEBwqx9jt6O_T8Ao0soEC6pgupnQKH8CFooZyrfSuQEBLmDbtDhZwROgl_fQJwF2uihu58F-EAPjpTKvwoKE4rPbKADpYKJULBd0Xwv94XOmGwoxwWNMs8Ad7XQLQhVzLKw9mJpjzwXJvcvv7xakONt2sn5tkg-_pkr2uwsBKSWBYudG1_NqKyw9oSbVlA3qNK0g0o_ET4WgVj8L6ZhzOaqxylxJJcufoFqK7SSTH1rtAjoKTYicAbHMFmf',
    unread: true,
    status: 'lost'
  },
  {
    id: 'c2',
    itemName: 'Biology Lab Manual',
    lastMessage: 'Can we meet at the library?',
    time: '1d',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTmU3I0inaCtBf3rburdxQcjF_7UvXzCs2bgR4aSfj_8u6OjTyXPoes9AKYIM-aOxX1i4vBADzSRlxzj3LjdBvdYfrf7jM4R7iNQC6bpjtXLGy9BwNKZrZKPk-8u6qJjZTuLMjZ2I8YD-yu_J7UMtfnnAYBoh86WZ2fctwJ_HxDTbt6J5q_KJke1kSY9z8tadg98nZGR5fKi4ruIQ9TLMs1JkziZaxH5XYbuigkSN-ApqsrX6kHHMoFyz5HVABZrKNW_3dR3Qra5q7',
    status: 'lost'
  }
];
