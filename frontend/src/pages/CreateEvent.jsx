import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventContext from '../context/EventContext';
import { toast } from 'react-toastify';

const PRESET_TICKET_TYPES = [
  'VIP',
  'VVIP',
  'Regular',
  'Early Bird',
  'Student',
  'General Admission',
];

const CATEGORY_OPTIONS = [
  'Concerts',
  'Film Festivals',
  'Sports',
  'Dance',
  'Science and Technology',
  'Charity',
  'Music Festivals',
  'Art Exhibitions',
  'Food Festivals',
  'Fashion Events',
];

const emptyTicket = (id) => ({
  id,
  ticket_type: '',
  custom_ticket_type: '',
  ticket_price: '',
});

const CreateEvent = () => {
  const navigate = useNavigate();
  const { create_event, create_tickets } = useContext(EventContext);

  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [start_date, setStart_date] = useState('');
  const [end_date, setEnd_date] = useState('');
  const [category, setCategory] = useState('');
  const [ticketTypes, setTicketTypes] = useState([emptyTicket(1)]);

  const handleTicketTypeChange = (id, field, value) => {
    setTicketTypes((current) =>
      current.map((ticketType) =>
        ticketType.id === id ? { ...ticketType, [field]: value } : ticketType
      )
    );
  };

  const handleAddTicketType = () => {
    const newId = ticketTypes.length ? Math.max(...ticketTypes.map((ticket) => ticket.id)) + 1 : 1;
    setTicketTypes((current) => [...current, emptyTicket(newId)]);
  };

  const handleRemoveTicketType = (id) => {
    setTicketTypes((current) => current.filter((ticketType) => ticketType.id !== id));
  };

  const resetForm = () => {
    setTitle('');
    setImage('');
    setDescription('');
    setLocation('');
    setStart_date('');
    setEnd_date('');
    setCategory('');
    setTicketTypes([emptyTicket(1)]);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const normalizedTickets = ticketTypes.map((ticketType) => ({
      ticket_type:
        ticketType.ticket_type === 'custom'
          ? ticketType.custom_ticket_type.trim()
          : ticketType.ticket_type.trim(),
      ticket_price: ticketType.ticket_price,
    }));

    if (normalizedTickets.some((ticketType) => !ticketType.ticket_type)) {
      toast.error('Each ticket needs a name.');
      return;
    }

    try {
      const eventResult = await create_event(
        title,
        image,
        description,
        location,
        start_date,
        end_date,
        category
      );

      if (!eventResult.success) {
        toast.error(eventResult.error || 'Failed to create event.');
        return;
      }

      const ticketResult = await create_tickets(eventResult.event_id, normalizedTickets);

      if (!ticketResult.success) {
        toast.error(ticketResult.error || 'Failed to create tickets.');
        return;
      }

      toast.success('Event and tickets created successfully!');
      resetForm();
      navigate('/findevent');
    } catch (error) {
      toast.error('An unexpected error occurred.');
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[linear-gradient(180deg,#fff7ef_0%,#fffdf8_35%,#f7efe4_100%)]">
      <section className="relative isolate overflow-hidden px-4 pb-20 pt-10 sm:px-6 lg:px-10">
        <div className="absolute inset-x-0 top-0 -z-10 h-[26rem] bg-[radial-gradient(circle_at_top_left,rgba(248,115,36,0.28),transparent_38%),radial-gradient(circle_at_top_right,rgba(251,191,36,0.3),transparent_34%),linear-gradient(135deg,#1f2937_0%,#312e81_42%,#7c2d12_100%)]" />
        <div className="absolute right-[-6rem] top-24 -z-10 h-64 w-64 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute left-[-4rem] top-52 -z-10 h-56 w-56 rounded-full bg-amber-100/70 blur-3xl" />

        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="max-w-2xl pt-8 text-white">
              <p className="text-sm uppercase tracking-[0.35em] text-orange-200">Create with intent</p>
              <h1 className="mt-4 max-w-xl text-5xl font-black leading-[0.95] sm:text-6xl">
                Stage an event page that already feels worth attending.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-orange-50/90 sm:text-lg">
                Shape the story, set the mood, then price each ticket tier exactly the way your audience will see it.
              </p>

              <div className="mt-10 grid gap-4 text-sm text-white/90 sm:grid-cols-3">
                <div className="border-l border-white/30 pl-4">
                  <p className="font-semibold">Poster-led setup</p>
                  <p className="mt-1 text-white/70">Strong imagery, tight copy, memorable first impression.</p>
                </div>
                <div className="border-l border-white/30 pl-4">
                  <p className="font-semibold">Flexible tickets</p>
                  <p className="mt-1 text-white/70">Use classic tiers or invent your own named access passes.</p>
                </div>
                <div className="border-l border-white/30 pl-4">
                  <p className="font-semibold">Viewer-ready</p>
                  <p className="mt-1 text-white/70">Ticket names and prices carry through to the public event view.</p>
                </div>
              </div>
            </div>

            <div className="lg:pt-8">
              <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 shadow-[0_30px_80px_rgba(15,23,42,0.35)] backdrop-blur">
                <div className="aspect-[4/3] bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
                <div className="grid gap-3 bg-white/95 p-6 text-slate-900 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Build flow</p>
                    <p className="mt-2 text-lg font-semibold">Event details, then ticket architecture.</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Best use</p>
                    <p className="mt-2 text-lg font-semibold">Concert nights, workshops, launches, screenings.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="relative mt-12 overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-[0_24px_80px_rgba(120,53,15,0.12)]"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#f97316,#f59e0b,#facc15)]" />

            <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
              <aside className="border-b border-black/5 bg-[linear-gradient(180deg,#fff8ef_0%,#fff4e6_100%)] p-8 lg:border-b-0 lg:border-r">
                <div className="max-w-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-600">Form guide</p>
                  <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900">
                    Design the event before you publish it.
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    Think like a host, not just an admin. Give the event a clear title, a poster-worthy image,
                    and ticket names that immediately explain who each option is for.
                  </p>
                </div>

                <div className="mt-10 space-y-5">
                  <div className="rounded-2xl border border-orange-100 bg-white px-5 py-4">
                    <p className="text-sm font-semibold text-slate-900">1. Set the atmosphere</p>
                    <p className="mt-1 text-sm text-slate-600">
                      Lead with a strong image, a specific title, and a short description with energy.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-orange-100 bg-white px-5 py-4">
                    <p className="text-sm font-semibold text-slate-900">2. Clarify access</p>
                    <p className="mt-1 text-sm text-slate-600">
                      Use names like VIP, Early Bird, or create your own custom access tier.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-orange-100 bg-white px-5 py-4">
                    <p className="text-sm font-semibold text-slate-900">3. Publish with confidence</p>
                    <p className="mt-1 text-sm text-slate-600">
                      Ticket labels and pricing will appear exactly as entered to attendees.
                    </p>
                  </div>
                </div>
              </aside>

              <div className="space-y-10 p-8 sm:p-10">
                <section>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Event setup</p>
                      <h3 className="mt-2 text-2xl font-black text-slate-900">Core details</h3>
                    </div>
                    <p className="hidden text-sm text-slate-500 sm:block">Everything attendees see starts here.</p>
                  </div>

                  <div className="mt-6 grid gap-6">
                    <div>
                      <label htmlFor="title" className="mb-2 block text-sm font-semibold text-slate-800">
                        Event Title
                      </label>
                      <input
                        type="text"
                        id="title"
                        name="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                        placeholder=" Rooftop Jazz Session"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="image" className="mb-2 block text-sm font-semibold text-slate-800">
                        Poster Image URL
                      </label>
                      <input
                        type="url"
                        id="image"
                        name="image"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                        placeholder="https://example.com/event-poster.jpg"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="description" className="mb-2 block text-sm font-semibold text-slate-800">
                        Description
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        rows="5"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                        placeholder="Describe the atmosphere, what people should expect, and why this event matters."
                        required
                      />
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      <div>
                        <label htmlFor="start_date" className="mb-2 block text-sm font-semibold text-slate-800">
                          Start Date
                        </label>
                        <input
                          type="date"
                          id="start_date"
                          name="start_date"
                          value={start_date}
                          onChange={(e) => setStart_date(e.target.value)}
                          className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="end_date" className="mb-2 block text-sm font-semibold text-slate-800">
                          End Date
                        </label>
                        <input
                          type="date"
                          id="end_date"
                          name="end_date"
                          value={end_date}
                          onChange={(e) => setEnd_date(e.target.value)}
                          className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
                      <div>
                        <label htmlFor="location" className="mb-2 block text-sm font-semibold text-slate-800">
                          Location
                        </label>
                        <input
                          type="text"
                          id="location"
                          name="location"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                          placeholder=" Kuala Lumpar"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="category" className="mb-2 block text-sm font-semibold text-slate-800">
                          Category
                        </label>
                        <select
                          id="category"
                          name="category"
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100"
                          required
                        >
                          <option value="" disabled>
                            Select a category...
                          </option>
                          {CATEGORY_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Access design</p>
                      <h3 className="mt-2 text-2xl font-black text-slate-900">Ticket studio</h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddTicketType}
                      className="rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
                    >
                      Add ticket type
                    </button>
                  </div>

                  <div className="mt-6 space-y-5">
                    {ticketTypes.map((ticketType, index) => (
                      <div
                        key={ticketType.id}
                        className="rounded-[1.5rem] border border-slate-200 bg-[linear-gradient(180deg,#ffffff_0%,#fff8f1_100%)] p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                              Ticket {index + 1}
                            </p>
                            <p className="mt-1 text-lg font-bold text-slate-900">Name the access tier clearly</p>
                          </div>
                          {ticketTypes.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveTicketType(ticketType.id)}
                              className="text-sm font-semibold text-red-600 transition hover:text-red-800"
                            >
                              Remove
                            </button>
                          )}
                        </div>

                        <div className="mt-5 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
                          <div>
                            <label htmlFor={`ticket_type_${index}`} className="mb-2 block text-sm font-semibold text-slate-800">
                              Ticket Type
                            </label>
                            <select
                              id={`ticket_type_${index}`}
                              name={`ticket_type_${index}`}
                              value={ticketType.ticket_type}
                              onChange={(e) => handleTicketTypeChange(ticketType.id, 'ticket_type', e.target.value)}
                              className="block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                              required
                            >
                              <option value="" disabled>
                                Choose a classic type or create your own...
                              </option>
                              {PRESET_TICKET_TYPES.map((preset) => (
                                <option key={preset} value={preset}>
                                  {preset}
                                </option>
                              ))}
                              <option value="custom">Custom name</option>
                            </select>
                          </div>

                          <div>
                            <label htmlFor={`price_${index}`} className="mb-2 block text-sm font-semibold text-slate-800">
                              Price
                            </label>
                            <input
                              type="number"
                              id={`price_${index}`}
                              name={`price_${index}`}
                              value={ticketType.ticket_price}
                              onChange={(e) => handleTicketTypeChange(ticketType.id, 'ticket_price', e.target.value)}
                              className="block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                              placeholder="20.00"
                              step="0.01"
                              min="0"
                              required
                            />
                          </div>
                        </div>

                        {ticketType.ticket_type === 'custom' && (
                          <div className="mt-5">
                            <label
                              htmlFor={`custom_ticket_type_${index}`}
                              className="mb-2 block text-sm font-semibold text-slate-800"
                            >
                              Custom Ticket Name
                            </label>
                            <input
                              type="text"
                              id={`custom_ticket_type_${index}`}
                              name={`custom_ticket_type_${index}`}
                              value={ticketType.custom_ticket_type}
                              onChange={(e) =>
                                handleTicketTypeChange(ticketType.id, 'custom_ticket_type', e.target.value)
                              }
                              className="block w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                              placeholder="e.g., Couples Pass, Table for 4, Weekend Access"
                              required={ticketType.ticket_type === 'custom'}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-[1.75rem] bg-slate-950 px-6 py-6 text-white">
                  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="max-w-xl">
                      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-orange-300">Publish</p>
                      <h3 className="mt-3 text-2xl font-black">Ready to launch your listing?</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-300">
                        Once saved, your attendees will see the same ticket names and prices exactly as entered here.
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white/85 transition hover:bg-white/10"
                      >
                        Reset form
                      </button>
                      <button
                        type="submit"
                        className="rounded-full bg-[linear-gradient(90deg,#f97316,#f59e0b)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(249,115,22,0.35)] transition hover:scale-[1.01] hover:shadow-[0_18px_36px_rgba(249,115,22,0.45)]"
                      >
                        Publish event
                      </button>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default CreateEvent;
