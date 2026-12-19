import { useRef, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Alert, SelectField, TextField } from '../../components/Field';
import { api, mediaUrl } from '../../lib/api';
import { useAuth } from '../../lib/auth';
import { formatDate, formatMoney } from '../../lib/format';
import { useApi, useMutation } from '../../lib/useApi';
import { Badge, DataState, PageHeader, Panel } from '../ui';
import './HospitalityPages.css';

type Room = {
  id: number;
  name: string;
  description: string | null;
  images: string[];
  nightly_rate: string;
  currency: string;
  inventory: number;
  available_rooms?: number;
};

type Hotel = {
  id: number;
  slug: string;
  name: string;
  city: string;
  country: string;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  stars: number | null;
  amenities: string[] | null;
  nearby: string[] | null;
  images: string[] | null;
  stay_policy: string | null;
  description: string | null;
  rooms: Room[];
};

type Stay = { check_in: string; check_out: string };
type BookingStatus = 'pending' | 'confirmed' | 'declined' | 'cancelled';
type Receipt = { reference: string; status: BookingStatus };
type Booking = Receipt & Stay & {
  quantity: number;
  nightly_rate: string;
  currency: string;
  room: { name: string; hotel: Pick<Hotel, 'slug' | 'name'> };
};
type Page<T> = { data: T[]; last_page: number };
type HotelDetail = { hotel: Hotel; earliest_check_in: string; stay: Stay | null };

const allHotels = '/app/hospitality';
const myBookings = allHotels + '/bookings';
const bookingLabels: Record<BookingStatus, string> = {
  pending: 'Pending hotel confirmation',
  confirmed: 'Confirmed',
  declined: 'Declined',
  cancelled: 'Cancelled',
};

function Pagination({ page, last, onPage }: { page: number; last: number; onPage: (page: number) => void }) {
  if (last < 2) return null;
  return (
    <nav className="hospitality-pages" aria-label="Pagination">
      <button className="button button-outline button-sm" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</button>
      <span>Page {page} of {last}</span>
      <button className="button button-outline button-sm" disabled={page >= last} onClick={() => onPage(page + 1)}>Next</button>
    </nav>
  );
}

export function HospitalityPage() {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ q: '', stars: '' });
  const result = useApi<Page<Hotel>>('/hospitality/hotels', [page, filters], { page, ...filters });
  const { user } = useAuth();

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setPage(1);
    setFilters({ q: String(fields.get('q')).trim(), stars: String(fields.get('stars')) });
  }

  return (
    <>
      <PageHeader title="Find a stay" subtitle="Browse partner hotels near your next match or wherever the season takes you."
        actions={user && !user.is_guest && <Link className="button button-outline button-sm" to={myBookings}>My bookings</Link>} />
      <Panel className="hospitality-search hospitality-destination">
        <form className="hospitality-dates" onSubmit={search} onReset={() => { setPage(1); setFilters({ q: '', stars: '' }); }}>
          <TextField label="Destination or hotel" name="q" type="search" maxLength={120} placeholder="Search by city, country or property" />
          <SelectField label="Hotel classification" name="stars">
            <option value="">All hotels</option>
            {[5, 4, 3, 2, 1].map((stars) => <option key={stars} value={stars}>{stars} {stars === 1 ? 'star' : 'stars'}</option>)}
          </SelectField>
          <div className="hospitality-search-actions">
            <button className="button button-green">Search hotels</button>
            {(filters.q || filters.stars) && <button type="reset" className="button button-outline">Clear</button>}
          </div>
        </form>
      </Panel>
      <DataState {...result} data={result.data?.data} onRetry={result.reload}
        empty={filters.q || filters.stars
          ? { title: 'No matching hotels', body: 'Try another destination or hotel classification.' }
          : { title: 'No hotels listed yet', body: 'Partner hotels will appear here when they’re published.' }}>
        {(hotels) => (
          <div className="hospitality-results">
            {hotels.map((hotel) => {
              const path = `${allHotels}/hotels/${hotel.slug}`;
              const room = hotel.rooms[0];
              const cover = mediaUrl(hotel.images?.[0] ?? room?.images[0]);
              return (
                <Panel key={hotel.id} className="hospitality-result panel-flush">
                  {cover && <Link className="hospitality-result-cover" to={path} aria-label={`View ${hotel.name}`}><img src={cover} alt="" loading="lazy" /></Link>}
                  <div className="hospitality-body">
                    <p className="hospitality-place">{hotel.city}, {hotel.country}</p>
                    <h2><Link to={path}>{hotel.name}</Link></h2>
                    {hotel.stars && <HotelStars stars={hotel.stars} />}
                    {hotel.description && <p className="hospitality-result-summary">{hotel.description}</p>}
                    {!!hotel.amenities?.length && <div className="hospitality-tags">{hotel.amenities.slice(0, 3).map((item, index) => <Badge key={index}>{item}</Badge>)}</div>}
                  </div>
                  <div className="hospitality-result-action">
                    {room && <p><strong>{formatMoney(room.nightly_rate, room.currency)}</strong><small>{room.name} · per night</small></p>}
                    <Link className="button button-green button-sm" to={path}>See hotel details</Link>
                    {hasPin(hotel) && <a href={mapLink(hotel)} target="_blank" rel="noopener noreferrer">See on OpenStreetMap</a>}
                  </div>
                </Panel>
              );
            })}
          </div>
        )}
      </DataState>
      {!result.loading && <Pagination page={page} last={result.data?.last_page ?? 1} onPage={setPage} />}
    </>
  );
}

function HotelStars({ stars }: { stars: number }) {
  return <span className="hospitality-stars" role="img" aria-label={`${stars}-star hotel`}>{'★'.repeat(stars)}</span>;
}

function hasPin(hotel: Hotel): hotel is Hotel & { latitude: number; longitude: number } {
  return typeof hotel.latitude === 'number' && typeof hotel.longitude === 'number';
}

function mapLink(hotel: Hotel & { latitude: number; longitude: number }) {
  return `https://www.openstreetmap.org/?mlat=${hotel.latitude}&mlon=${hotel.longitude}#map=16/${hotel.latitude}/${hotel.longitude}`;
}

function HotelLocation({ hotel }: { hotel: Hotel }) {
  const address = [hotel.address, hotel.city, hotel.country].filter(Boolean).join(', ');
  const pinned = hasPin(hotel) ? hotel : null;
  const delta = 0.009;
  const bbox = pinned ? [
    Math.max(-180, pinned.longitude - delta), Math.max(-85.0511, pinned.latitude - delta),
    Math.min(180, pinned.longitude + delta), Math.min(85.0511, pinned.latitude + delta),
  ].join(',') : '';

  return (
    <Panel className="hospitality-location">
      <h2>Location</h2>
      <p>{address}</p>
      {pinned && (
        <>
          <iframe title={`OpenStreetMap location of ${hotel.name}`} loading="lazy"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${pinned.latitude}%2C${pinned.longitude}`} />
          <a href={mapLink(pinned)} target="_blank" rel="noopener noreferrer">Open larger map</a>
        </>
      )}
    </Panel>
  );
}

function PropertyGallery({ photos, name }: { photos: string[]; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  if (!photos.length) return null;

  return (
    <>
      <div className={`hospitality-property-gallery hospitality-photos-${Math.min(photos.length, 4)}`}>
        {photos.slice(0, 4).map((photo, index) => (
          <button key={photo} type="button" aria-label={`Open photo ${index + 1} of ${name}`}
            onClick={() => { setSelected(index); dialog.current?.showModal(); }}>
            <img src={mediaUrl(photo) ?? undefined} alt={`${name}, photo ${index + 1}`} />
            {index === 0 && <span>View {photos.length} {photos.length === 1 ? 'photo' : 'photos'}</span>}
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="hospitality-photo-dialog" aria-label={`Photos of ${name}`}>
        <div className="hospitality-photo-toolbar">
          <span>Photo {selected + 1} of {photos.length}</span>
          <button type="button" className="button button-outline button-sm" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <img src={mediaUrl(photos[selected]) ?? undefined} alt={`${name}, photo ${selected + 1}`} loading="lazy" />
        {photos.length > 1 && (
          <div className="hospitality-pages">
            <button className="button button-outline button-sm" disabled={selected === 0} onClick={() => setSelected(selected - 1)}>Previous</button>
            <button className="button button-outline button-sm" disabled={selected === photos.length - 1} onClick={() => setSelected(selected + 1)}>Next</button>
          </div>
        )}
      </dialog>
    </>
  );
}

function RoomPhotos({ photos, name }: { photos: string[]; name: string }) {
  const [selected, setSelected] = useState(0);
  const photo = mediaUrl(photos[selected] ?? photos[0]);
  if (!photo) return null;

  return (
    <div className="hospitality-gallery">
      <img className="hospitality-photo" src={photo} alt={`${name}, photo ${selected + 1}`} loading="lazy" />
      {photos.length > 1 && (
        <div className="hospitality-thumbs" aria-label={`${name} photos`}>
          {photos.map((image, index) => (
            <button key={image} type="button" onClick={() => setSelected(index)}
              aria-label={`Show photo ${index + 1} of ${name}`} aria-pressed={selected === index}>
              <img src={mediaUrl(image) ?? undefined} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function HospitalityHotelPage() {
  const { slug } = useParams();
  return <HotelRooms key={slug} slug={slug ?? ''} />;
}

function HotelRooms({ slug }: { slug: string }) {
  const path = `/hospitality/hotels/${encodeURIComponent(slug)}`;
  const result = useApi<HotelDetail>(path);

  return (
    <>
      <Link className="hospitality-back" to={allHotels}>← All hotels</Link>
      <DataState {...result} onRetry={result.reload}>
        {({ hotel, earliest_check_in }) => (
          <>
            <PageHeader title={hotel.name} subtitle={`${hotel.city}, ${hotel.country}`}
              actions={<>
                {hotel.stars && <HotelStars stars={hotel.stars} />}
                {hotel.rooms.length > 0 && <a className="button button-green button-sm" href="#hotel-rooms">Explore rooms</a>}
              </>} />
            <PropertyGallery name={hotel.name} photos={hotel.images?.length ? hotel.images : Array.from(new Set(hotel.rooms.flatMap((room) => room.images))).slice(0, 8)} />
            <div className="hospitality-overview">
              <div className="hospitality-overview-stack">
                {hotel.description && <Panel><h2>About the hotel</h2><p className="hospitality-prose">{hotel.description}</p></Panel>}
                {!!hotel.amenities?.length && <Panel><h2>Facilities</h2><ul className="hospitality-facilities">
                  {hotel.amenities.map((item, index) => <li key={index}>{item}</li>)}
                </ul></Panel>}
                {hotel.stay_policy && <Panel><h2>Stay information</h2><p className="hospitality-prose">{hotel.stay_policy}</p></Panel>}
              </div>
              <div className="hospitality-overview-stack">
                <HotelLocation hotel={hotel} />
                {!!hotel.nearby?.length && <Panel><h2>Explore the area</h2><ul className="hospitality-nearby">
                  {hotel.nearby.map((item, index) => <li key={index}>{item}</li>)}
                </ul></Panel>}
              </div>
            </div>
            <RoomOptions hotel={hotel} earliestCheckIn={earliest_check_in} path={path} />
          </>
        )}
      </DataState>
    </>
  );
}

function RoomOptions({ hotel, earliestCheckIn, path }: { hotel: Hotel; earliestCheckIn: string; path: string }) {
  const [stay, setStay] = useState<Stay | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const availability = useApi<HotelDetail>(stay ? path : null, [stay], stay ?? undefined);
  const { user } = useAuth();
  const checkedStay = availability.data?.stay;
  const checkedRooms = !availability.loading && stay && checkedStay?.check_in === stay.check_in
    && checkedStay?.check_out === stay.check_out ? availability.data?.hotel.rooms : undefined;

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSelectedRoom(null);
    setStay({ check_in: String(form.get('check_in')), check_out: String(form.get('check_out')) });
  }

  return (
    <>
      <h2 className="hospitality-rooms-heading" id="hotel-rooms">Rooms</h2>
      {hotel.rooms.length > 0 && (
        <Panel className="hospitality-search">
          <p>Choose your dates to check availability. You can browse all room types below.</p>
          <form className="hospitality-dates" onSubmit={search} onChange={() => {
            setStay(null);
            setSelectedRoom(null);
          }}>
            <TextField label="Check-in" type="date" name="check_in" min={earliestCheckIn} required />
            <TextField label="Check-out" type="date" name="check_out" min={earliestCheckIn} required />
            <button className="button button-green" disabled={!!stay && availability.loading}>
              {stay && availability.loading ? 'Checking…' : 'Check availability'}
            </button>
          </form>
        </Panel>
      )}
      {stay && availability.error && <Alert>{availability.error}</Alert>}
      {receipt && (
        <Alert kind="success">
          Request {receipt.reference} · {bookingLabels[receipt.status]}. <Link to={myBookings}>View my bookings</Link>
        </Alert>
      )}
      <DataState loading={false} error={null} data={hotel.rooms}
        empty={{ title: 'No room types listed', body: 'Check back when this hotel publishes its rooms.' }}>
        {(rooms) => (
          <div className="grid-2 hospitality-grid">
            {rooms.map((room) => {
              const available = checkedRooms?.find(({ id }) => id === room.id)?.available_rooms;
              return (
                <Panel key={room.id} className="hospitality-card panel-flush">
                  <RoomPhotos photos={room.images} name={room.name} />
                  <div className="hospitality-body">
                    <h3>{room.name}</h3>
                    {room.description && <p>{room.description}</p>}
                    <p><strong>{formatMoney(room.nightly_rate, room.currency)}</strong> per room, per night</p>
                    {available === undefined
                      ? <Badge>Check dates for availability</Badge>
                      : <Badge tone={available ? 'green' : 'neutral'}>{available ? `${available} available for your dates` : 'Unavailable for your dates'}</Badge>}
                    {!!available && stay && (
                      user && !user.is_guest
                        ? selectedRoom === room.id
                          ? <BookingForm key={`${room.id}-${stay.check_in}-${stay.check_out}`} room={{ ...room, available_rooms: available }} stay={stay} onBooked={(saved) => {
                            setReceipt(saved);
                            setSelectedRoom(null);
                            availability.reload();
                          }} />
                          : <button className="button button-green button-sm" onClick={() => setSelectedRoom(room.id)}>Request rooms</button>
                        : <Link className="button button-outline button-sm" to="/login" state={{ from: `${allHotels}/hotels/${hotel.slug}` }}>Sign in to request rooms</Link>
                    )}
                  </div>
                </Panel>
              );
            })}
          </div>
        )}
      </DataState>
    </>
  );
}

function BookingForm({ room, stay, onBooked }: { room: Room; stay: Stay; onBooked: (receipt: Receipt) => void }) {
  const { user } = useAuth();
  const requestKey = useRef<string | null>(null);
  const mutation = useMutation((details: Record<string, string | boolean>) =>
    api.post<Receipt>(`/hospitality/rooms/${room.id}/book`, { ...stay, ...details, request_key: requestKey.current }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.pending) return;
    const form = new FormData(event.currentTarget);
    requestKey.current ??= crypto.randomUUID();
    const receipt = await mutation.run({
      guest_name: String(form.get('guest_name')),
      guest_email: String(form.get('guest_email')),
      guest_phone: String(form.get('guest_phone')),
      quantity: String(form.get('quantity')),
      share_contact: form.has('share_contact'),
    });
    if (receipt) onBooked(receipt);
  }

  return (
    <form className="hospitality-booking" onSubmit={submit}>
      {mutation.error && <Alert>{mutation.error}</Alert>}
      <fieldset disabled={mutation.pending}>
        <TextField label="Full name" name="guest_name" autoComplete="name" defaultValue={user?.name} maxLength={255} required />
        <TextField label="Email" name="guest_email" type="email" autoComplete="email" defaultValue={user?.email ?? ''} maxLength={255} required />
        <TextField label="Phone number" name="guest_phone" type="tel" autoComplete="tel" defaultValue={user?.phone ?? ''} minLength={6} maxLength={40} required />
        <TextField label="Rooms" name="quantity" type="number" min={1} max={room.available_rooms} defaultValue={1} required />
        <label className="hospitality-consent">
          <input name="share_contact" type="checkbox" required />
          Share my contact and stay details with this hotel so it can confirm my booking and arrange payment directly.
        </label>
        <button className="button button-green" type="submit">{mutation.pending ? 'Submitting…' : 'Send booking request'}</button>
      </fieldset>
    </form>
  );
}

export function HospitalityBookingsPage() {
  const [page, setPage] = useState(1);
  const { user } = useAuth();
  const canBook = user && !user.is_guest;
  const result = useApi<Page<Booking>>(canBook ? '/me/hospitality-bookings' : null, [page], { page });

  return (
    <>
      <PageHeader title="My hospitality bookings" subtitle="Track the room requests you’ve sent to partner hotels."
        actions={<Link className="button button-outline button-sm" to={allHotels}>Browse hotels</Link>} />
      <DataState {...result} data={result.data?.data} onRetry={result.reload}
        empty={canBook ? { title: 'No booking requests yet' } : { title: 'Sign in to view your bookings', action: <Link className="button button-green" to="/login">Sign in</Link> }}>
        {(bookings) => (
          <div className="grid-2 hospitality-grid">
            {bookings.map((booking) => (
              <Panel key={booking.reference} className="hospitality-receipt">
                <Badge tone={booking.status === 'confirmed' ? 'green' : booking.status === 'pending' ? 'gold' : 'neutral'}>{bookingLabels[booking.status]}</Badge>
                <h2>{booking.room.hotel.name}</h2>
                <p>{booking.room.name} · {booking.quantity} {booking.quantity === 1 ? 'room' : 'rooms'}</p>
                <p>{formatDate(booking.check_in + 'T00:00:00')} to {formatDate(booking.check_out + 'T00:00:00')}</p>
                <p>{formatMoney(booking.nightly_rate, booking.currency)} per room, per night</p>
                <small>{booking.reference}</small>
              </Panel>
            ))}
          </div>
        )}
      </DataState>
      {!result.loading && <Pagination page={page} last={result.data?.last_page ?? 1} onPage={setPage} />}
    </>
  );
}
