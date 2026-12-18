import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'
import { supabase } from '../supabaseClient.js'
import '../styles/Account.css'

function Account() {
    const { user, loading, error: authError, logOut } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (!loading && !user) navigate('/login', { replace: true })
    }, [loading, user, navigate])

    if (loading || !user) {
        return <main className="account-page"><p className="account-loading">Loading your account…</p></main>
    }

    return <AccountProfile key={user.id} user={user} authError={authError} logOut={logOut} />
}

function AccountProfile({ user, authError, logOut }) {
    const navigate = useNavigate()
    const metadata = user.user_metadata ?? {}
    const currentAvatar = metadata.avatar_url || metadata.picture || ''
    const [username, setUsername] = useState(metadata.username ?? '')
    const [bio, setBio] = useState(metadata.bio ?? '')
    const [avatarFile, setAvatarFile] = useState(null)
    const [avatarPreview, setAvatarPreview] = useState('')
    const [message, setMessage] = useState('')
    const [isSaving, setIsSaving] = useState(false)
    const [isSigningOut, setIsSigningOut] = useState(false)

    useEffect(() => () => {
        if (avatarPreview) URL.revokeObjectURL(avatarPreview)
    }, [avatarPreview])

    function handlePhotoChange(event) {
        const file = event.target.files?.[0]
        setMessage('')
        if (!file) return
        const supportedImageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
        if (!supportedImageTypes.includes(file.type)) {
            setMessage('Choose a JPG, PNG, WebP, GIF, or AVIF image for your profile photo.')
            event.target.value = ''
            return
        }
        if (file.size > 5 * 1024 * 1024) {
            setMessage('Your profile photo must be smaller than 5 MB.')
            event.target.value = ''
            return
        }
        if (avatarPreview) URL.revokeObjectURL(avatarPreview)
        setAvatarPreview(URL.createObjectURL(file))
        setAvatarFile(file)
    }

    async function handleSave(event) {
        event.preventDefault()
        if (!supabase || !user) {
            setMessage('Your profile could not be saved because the account connection is unavailable.')
            return
        }

        setIsSaving(true)
        setMessage('')
        try {
            let avatarUrl = currentAvatar

            if (avatarFile) {
                const extension = avatarFile.name.split('.').pop()?.toLowerCase() || 'jpg'
                const filePath = `${user.id}/${Date.now()}.${extension}`
                const { error: uploadError } = await supabase.storage
                    .from('avatars')
                    .upload(filePath, avatarFile, {
                        cacheControl: '3600',
                        contentType: avatarFile.type,
                        upsert: false,
                    })

                if (uploadError) throw uploadError

                const { data } = supabase.storage.from('avatars').getPublicUrl(filePath)
                avatarUrl = data.publicUrl
            }

            const { error: updateError } = await supabase.auth.updateUser({
                data: {
                    ...metadata,
                    username: username.trim(),
                    bio: bio.trim(),
                    avatar_url: avatarUrl,
                },
            })

            if (updateError) throw updateError
            setAvatarFile(null)
            setMessage('Your profile has been updated.')
        } catch (saveError) {
            setMessage(saveError instanceof Error ? saveError.message : 'Could not save your profile. Please try again.')
        } finally {
            setIsSaving(false)
        }
    }

    async function handleSignOut() {
        setIsSigningOut(true)
        const { error: signOutError } = await logOut()
        setIsSigningOut(false)
        if (signOutError) {
            setMessage(signOutError.message)
            return
        }
        navigate('/login')
    }

    const avatar = avatarPreview || currentAvatar
    const initials = (username || user.email || 'U').slice(0, 1).toUpperCase()

    return (
        <main className="account-page">
            <section className="account-card" aria-labelledby="account-title">
                <div className="account-intro">
                    <p className="account-eyebrow">YOUR BLOOM SPACE</p>
                    <h1 id="account-title">My account</h1>
                    <p>Make this little corner yours.</p>
                </div>

                {authError && <p className="account-message" role="status">{authError}</p>}

                <form className="account-form" onSubmit={handleSave}>
                    <div className="account-avatar-area">
                        <div className="account-avatar" aria-label="Profile photo preview">
                            {avatar
                                ? <img src={avatar} alt="Your profile" />
                                : <span>{initials}</span>}
                        </div>
                        <label className="account-photo-button">
                            Change photo
                            <input type="file" accept=".jpg,.jpeg,.png,.webp,.gif,.avif" onChange={handlePhotoChange} />
                        </label>
                        <span className="account-photo-hint">Image files up to 5 MB</span>
                    </div>

                    <label className="account-field">
                        <span>Username</span>
                        <input
                            type="text"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            placeholder="What should we call you?"
                            maxLength={40}
                            required
                        />
                    </label>

                    <label className="account-field">
                        <span>Email</span>
                        <input type="email" value={user.email ?? ''} readOnly />
                    </label>

                    <label className="account-field">
                        <span>Bio</span>
                        <textarea
                            value={bio}
                            onChange={(event) => setBio(event.target.value)}
                            placeholder="Tell people a little about yourself…"
                            maxLength={240}
                            rows={4}
                        />
                        <small>{bio.length}/240</small>
                    </label>

                    {message && <p className="account-message" role="status">{message}</p>}

                    <div className="account-actions">
                        <button className="account-save" type="submit" disabled={isSaving}>
                            {isSaving ? 'Saving…' : 'Save profile'}
                        </button>
                        <button className="account-signout" type="button" onClick={handleSignOut} disabled={isSigningOut}>
                            {isSigningOut ? 'Signing out…' : 'Log out'}
                        </button>
                    </div>
                </form>
            </section>
        </main>
    )
}

export default Account