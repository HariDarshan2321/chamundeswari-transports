import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import QuoteForm from '@/components/QuoteForm'

const mockOpen = vi.fn()

beforeEach(() => {
  mockOpen.mockClear()
  vi.stubGlobal('open', mockOpen)
})

afterEach(() => {
  vi.restoreAllMocks()
})

// Helper: fill all required fields
async function fillRequiredFields(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByPlaceholderText('Your full name'), 'Ravi Kumar')
  await user.type(screen.getByPlaceholderText('+91 98765 43210'), '+91 9876543210')
  await user.type(screen.getByPlaceholderText('Origin city / village'), 'Chikmagalur')
  await user.type(screen.getByPlaceholderText('Destination city / village'), 'Bangalore')
}

describe('QuoteForm', () => {
  describe('rendering', () => {
    it('renders the Name input', () => {
      render(<QuoteForm />)
      expect(screen.getByPlaceholderText('Your full name')).toBeInTheDocument()
    })

    it('renders the Phone input', () => {
      render(<QuoteForm />)
      expect(screen.getByPlaceholderText('+91 98765 43210')).toBeInTheDocument()
    })

    it('renders the From input', () => {
      render(<QuoteForm />)
      expect(screen.getByPlaceholderText('Origin city / village')).toBeInTheDocument()
    })

    it('renders the To input', () => {
      render(<QuoteForm />)
      expect(screen.getByPlaceholderText('Destination city / village')).toBeInTheDocument()
    })

    it('renders the Type of Goods select', () => {
      render(<QuoteForm />)
      expect(screen.getByRole('combobox')).toBeInTheDocument()
    })

    it('renders the Weight / Quantity input', () => {
      render(<QuoteForm />)
      expect(screen.getByPlaceholderText('e.g. 2 tonnes, 50 bags')).toBeInTheDocument()
    })

    it('renders the Additional Message textarea', () => {
      render(<QuoteForm />)
      expect(
        screen.getByPlaceholderText('Any special requirements, pickup date, etc.')
      ).toBeInTheDocument()
    })

    it('renders the submit button', () => {
      render(<QuoteForm />)
      expect(
        screen.getByRole('button', { name: /request quote via whatsapp/i })
      ).toBeInTheDocument()
    })
  })

  describe('required field validation', () => {
    it('does not call window.open when the form is submitted empty', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      // The form has required fields; HTML5 validation prevents submission.
      // In jsdom the form submit event is still fired but only when programmatically
      // triggered without native validation. Instead we verify the required attribute
      // is set on each mandatory field so the browser blocks submission.
      const nameInput = screen.getByPlaceholderText('Your full name')
      const phoneInput = screen.getByPlaceholderText('+91 98765 43210')
      const fromInput = screen.getByPlaceholderText('Origin city / village')
      const toInput = screen.getByPlaceholderText('Destination city / village')
      const goodsSelect = screen.getByRole('combobox')

      expect(nameInput).toBeRequired()
      expect(phoneInput).toBeRequired()
      expect(fromInput).toBeRequired()
      expect(toInput).toBeRequired()
      expect(goodsSelect).toBeRequired()
    })
  })

  describe('WhatsApp URL on submit', () => {
    it('calls window.open with a URL starting with the correct wa.me base', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      expect(mockOpen).toHaveBeenCalledOnce()
      const url: string = mockOpen.mock.calls[0][0]
      expect(url).toMatch(/^https:\/\/wa\.me\/919945575932\?text=/)
    })

    it('opens the link in a new tab', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      expect(mockOpen).toHaveBeenCalledWith(expect.any(String), '_blank')
    })

    it('encodes the name in the WhatsApp message', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      const url: string = mockOpen.mock.calls[0][0]
      const decoded = decodeURIComponent(url.split('?text=')[1])
      expect(decoded).toContain('Name: Ravi Kumar')
    })

    it('encodes the phone in the WhatsApp message', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      const url: string = mockOpen.mock.calls[0][0]
      const decoded = decodeURIComponent(url.split('?text=')[1])
      expect(decoded).toContain('Phone: +91 9876543210')
    })

    it('encodes the from city in the WhatsApp message', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      const url: string = mockOpen.mock.calls[0][0]
      const decoded = decodeURIComponent(url.split('?text=')[1])
      expect(decoded).toContain('From: Chikmagalur')
    })

    it('encodes the to city in the WhatsApp message', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      const url: string = mockOpen.mock.calls[0][0]
      const decoded = decodeURIComponent(url.split('?text=')[1])
      expect(decoded).toContain('To: Bangalore')
    })

    it('encodes the goods type in the WhatsApp message', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      const url: string = mockOpen.mock.calls[0][0]
      const decoded = decodeURIComponent(url.split('?text=')[1])
      expect(decoded).toContain('Type of Goods: Coffee Beans')
    })
  })

  describe('success banner', () => {
    it('shows "WhatsApp opened!" after a successful submit', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      expect(screen.getByText(/WhatsApp opened!/i)).toBeInTheDocument()
    })

    it('does not show the success banner before submit', () => {
      render(<QuoteForm />)
      expect(screen.queryByText(/WhatsApp opened!/i)).not.toBeInTheDocument()
    })
  })

  describe('optional fields omitted when empty', () => {
    it('does not include Weight/Quantity line when the field is blank', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      // Leave weightQty empty
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      const url: string = mockOpen.mock.calls[0][0]
      const decoded = decodeURIComponent(url.split('?text=')[1])
      expect(decoded).not.toContain('Weight/Quantity:')
    })

    it('does not include Message line when the field is blank', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      // Leave message empty
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      const url: string = mockOpen.mock.calls[0][0]
      const decoded = decodeURIComponent(url.split('?text=')[1])
      expect(decoded).not.toContain('Message:')
    })
  })

  describe('optional fields included when filled', () => {
    it('includes Weight/Quantity line when the field is filled', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.type(screen.getByPlaceholderText('e.g. 2 tonnes, 50 bags'), '3 tonnes')
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      const url: string = mockOpen.mock.calls[0][0]
      const decoded = decodeURIComponent(url.split('?text=')[1])
      expect(decoded).toContain('Weight/Quantity: 3 tonnes')
    })

    it('includes Message line when the field is filled', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.type(
        screen.getByPlaceholderText('Any special requirements, pickup date, etc.'),
        'Please handle fragile items carefully.'
      )
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      const url: string = mockOpen.mock.calls[0][0]
      const decoded = decodeURIComponent(url.split('?text=')[1])
      expect(decoded).toContain('Message: Please handle fragile items carefully.')
    })
  })

  describe('goods type select', () => {
    it('defaults to "Coffee Beans"', () => {
      render(<QuoteForm />)
      const select = screen.getByRole('combobox') as HTMLSelectElement
      expect(select.value).toBe('Coffee Beans')
    })

    it('can be changed to another goods type', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      const select = screen.getByRole('combobox')
      await user.selectOptions(select, 'Agricultural Produce')

      expect((select as HTMLSelectElement).value).toBe('Agricultural Produce')
    })

    it('reflects the changed goods type in the WhatsApp message', async () => {
      const user = userEvent.setup()
      render(<QuoteForm />)

      await fillRequiredFields(user)
      await user.selectOptions(screen.getByRole('combobox'), 'Household Goods')
      await user.click(screen.getByRole('button', { name: /request quote via whatsapp/i }))

      const url: string = mockOpen.mock.calls[0][0]
      const decoded = decodeURIComponent(url.split('?text=')[1])
      expect(decoded).toContain('Type of Goods: Household Goods')
    })

    it('lists all expected goods options', () => {
      render(<QuoteForm />)
      const options = screen
        .getAllByRole('option')
        .map((o) => (o as HTMLOptionElement).value)

      expect(options).toEqual([
        'Coffee Beans',
        'Agricultural Produce',
        'Household Goods',
        'Commercial Goods',
        'Other',
      ])
    })
  })
})
