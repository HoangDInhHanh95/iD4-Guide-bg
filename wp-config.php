<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'id4center' );

/** Database username */
define( 'DB_USER', 'id4center' );

/** Database password */
define( 'DB_PASSWORD', 'id4guidercenter@2025' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'E>~}f&n,}!3D^)+p}&ROy,gOl)M{MVP3grB&*JAJ0)tGp:;)Q#CqxXlVUjhQG~b[' );
define( 'SECURE_AUTH_KEY',  's%f~I#<-N[Xv)A^l)_+^9JmmqMJ~-kywuQn!91lMT[rz q+i0z?HEcT$Gm@ZB1>s' );
define( 'LOGGED_IN_KEY',    '*q$< },sUpOtOM<*R?Or*|3vv}9}hdtT-tptx_SCj=!yCv`Xn74FEH_+;OYPKd(c' );
define( 'NONCE_KEY',        '!?B:AlwpwRWh,0oON8Z[t>Xj?m|&({ ^JGrD`j7J7Xo!M&B]PE7ePw^t{ArJ7Ign' );
define( 'AUTH_SALT',        '^RgIK$]kQYqA7wDkv2te^g@ZRh|nbq8v)z s+WdY%TT?L[9BUj;IQpLtMv}u}k^>' );
define( 'SECURE_AUTH_SALT', 'X<<^k^BP}ab;LN `bdR}WP7Kq$ws[dtI39Z`gQ28Ktk9@gu[pTp~cmkMr>GQ5[Wy' );
define( 'LOGGED_IN_SALT',   'uc{Ebo(RAVA}pYSR?,xrxQZX`ccZU%uB[G}a))4,y)G(UV !TO2.d)6]Q&mXMiPE' );
define( 'NONCE_SALT',       'O:Q(xT.`;<;H?$^E?N-Et8JT=O@?LX./zjVto| {s[t<-sWpl)hp^wEk!hjsW5TT' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'iD4_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
